import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  clampPostpartumDay,
  enforceSafetyOverride,
  evaluateDangerSigns,
  getRiskPhaseForDay,
  validateTriageRequest,
} from './src/utils/triageRules.ts';
import type { LanguageCode, PatientType, TriageRequest, TriageResult, UrgencyLevel } from './src/types/triage.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Shared server-side Gemini client with required AI Studio telemetry header
const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

interface ModelCandidate {
  id: string;
  thinkingLevel?: 'minimal' | 'low';
}

// Requested fast Gemini Flash fallback chain with minimal/low thinking overhead
const MODEL_CANDIDATES: ModelCandidate[] = [
  { id: 'gemini-3.5-flash', thinkingLevel: 'minimal' },
  { id: 'gemini-2.5-flash' },
  { id: 'gemini-3.5-flash-lite', thinkingLevel: 'minimal' },
  { id: 'gemini-helium', thinkingLevel: 'minimal' },
];

const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  en: 'English',
  fr: 'French',
  ar: 'Arabic',
};

const TRIAGE_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    urgency: {
      type: 'string',
      enum: ['EMERGENCY', 'URGENT', 'ROUTINE'],
      description: 'Triage urgency level. Use EMERGENCY for immediate life-safety risk, URGENT for clinician evaluation within 24 hours, ROUTINE for normal home monitoring.',
    },
    headline: {
      type: 'string',
      description: 'Concise, calm, plain-language triage headline in the requested output language. Never state a definitive medical diagnosis.',
    },
    plainExplanation: {
      type: 'string',
      description: '2-3 empathetic plain-language sentences in the requested output language explaining what might be happening and framing it as possibilities requiring clinician confirmation.',
    },
    immediateNextSteps: {
      type: 'array',
      items: { type: 'string' },
      description: '3 to 4 concrete, actionable immediate next steps in the requested output language.',
    },
    timingClinicalNote: {
      type: 'string',
      description: '1-2 sentences in the requested output language explaining why the specific postpartum day matters clinically.',
    },
    mythVsReality: {
      type: 'object',
      properties: {
        hasMyth: { type: 'boolean' },
        mythTitle: {
          type: 'string',
          description: 'Short quoted belief or common misconception related to the scenario in the requested output language.',
        },
        realityExplanation: {
          type: 'string',
          description: 'Empathetic, clear biological explanation correcting the misconception or reinforcing safe postnatal practice in the requested output language.',
        },
      },
      required: ['hasMyth', 'mythTitle', 'realityExplanation'],
    },
    sbar: {
      type: 'object',
      properties: {
        situation: {
          type: 'string',
          description: 'Concise clinical English S (Situation) statement for a midwife or ER doctor.',
        },
        background: {
          type: 'string',
          description: 'Concise clinical English B (Background) statement including postpartum day, patient type, and WHO red flags.',
        },
        assessment: {
          type: 'string',
          description: 'Concise clinical English A (Assessment) statement using differential phrasing (e.g., high suspicion for / rule out).',
        },
        recommendation: {
          type: 'string',
          description: 'Concise clinical English R (Recommendation) statement outlining evaluation timeline and safety checks.',
        },
        translatedKeyPoints: {
          type: 'array',
          items: { type: 'string' },
          description: 'If output language is French or Arabic, provide 3 crisp translated bullet summaries for the patient. Empty array if English.',
        },
      },
      required: ['situation', 'background', 'assessment', 'recommendation', 'translatedKeyPoints'],
    },
    evidenceCitations: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          source: { type: 'string' },
          section: { type: 'string' },
          relevance: { type: 'string' },
        },
        required: ['source', 'section', 'relevance'],
      },
      description: '2 to 3 citations referencing WHO Recommendations on Maternal and Newborn Care for a Positive Postnatal Experience (2022) and/or WHO IMCI Newborn Danger Signs.',
    },
  },
  required: [
    'urgency',
    'headline',
    'plainExplanation',
    'immediateNextSteps',
    'timingClinicalNote',
    'mythVsReality',
    'sbar',
    'evidenceCitations',
  ],
};

function sanitizeJsonText(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('```')) {
    return trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  }
  return trimmed;
}

function isValidUrgency(value: unknown): value is UrgencyLevel {
  return value === 'EMERGENCY' || value === 'URGENT' || value === 'ROUTINE';
}

interface ParsedModelOutput {
  urgency: UrgencyLevel;
  headline: string;
  plainExplanation: string;
  immediateNextSteps: string[];
  timingClinicalNote: string;
  mythVsReality: {
    hasMyth: boolean;
    mythTitle: string;
    realityExplanation: string;
  };
  sbar: {
    situation: string;
    background: string;
    assessment: string;
    recommendation: string;
    translatedKeyPoints?: string[];
  };
  evidenceCitations: Array<{ source: string; section: string; relevance: string }>;
}

function extractTextFromInteraction(interaction: {
  output_text?: string;
  steps?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
}): string {
  if (typeof interaction.output_text === 'string' && interaction.output_text.trim().length > 0) {
    return interaction.output_text;
  }
  if (Array.isArray(interaction.steps)) {
    const collected: string[] = [];
    for (const step of interaction.steps) {
      if (step.type === 'model_output' && Array.isArray(step.content)) {
        for (const block of step.content) {
          if (block.type === 'text' && typeof block.text === 'string') {
            collected.push(block.text);
          }
        }
      }
    }
    return collected.join('\n').trim();
  }
  return '';
}

async function runGeminiTriage(params: {
  patient: PatientType;
  daySinceBirth: number;
  language: LanguageCode;
  symptomText: string;
  triggeredSignSummaries: string[];
  isRedFlagOverride: boolean;
}): Promise<{ parsed: ParsedModelOutput; modelUsed: string }> {
  if (!ai) {
    const err = new Error('GEMINI_API_KEY is not configured on the server.');
    (err as Error & { statusCode?: number }).statusCode = 503;
    throw err;
  }

  const phase = getRiskPhaseForDay(params.daySinceBirth);
  const langName = LANGUAGE_NAMES[params.language];
  const patientLabel = params.patient === 'mother' ? 'Postpartum Mother' : 'Newborn Infant';

  const systemInstruction = [
    'You are First42, a careful, empathetic clinical triage education and handoff assistant aligned strictly with the WHO Recommendations on Maternal and Newborn Care for a Positive Postnatal Experience (2022) and WHO IMCI Newborn Danger Signs.',
    'Safety rules:',
    '1. Never claim a definitive medical diagnosis. Use possibility framing ("may indicate", "consistent with", "needs evaluation to rule out").',
    '2. If any WHO danger sign is flagged below, urgency MUST be "EMERGENCY". Never downplay or minimize postpartum hemorrhage, preeclampsia symptoms, neonatal fever >= 38°C, hypothermia < 35.5°C, poor feeding, lethargy, respiratory distress, jaundice of palms/soles, convulsions, DVT, or self-harm thoughts.',
    `3. Write patient-facing fields (headline, plainExplanation, immediateNextSteps, timingClinicalNote, mythVsReality, evidenceCitations) in ${langName}.`,
    '4. ALWAYS write sbar.situation, sbar.background, sbar.assessment, and sbar.recommendation in crisp, hospital-grade clinical English for direct handoff to a midwife or ER doctor.',
    params.language === 'en'
      ? '5. Set sbar.translatedKeyPoints to an empty array [].'
      : `5. Provide exactly 3 concise bullet strings in sbar.translatedKeyPoints written in ${langName} summarizing the SBAR for the patient.`,
    '6. Keep responses concise, warm, non-judgmental, and structured strictly as valid JSON matching the schema.',
    '7. In mythVsReality: if the user mentions a folk remedy, family advice, or misconception, respectfully address it with clear biology; otherwise address the single most relevant common misconception for this Day 1–42 concern.',
    '8. Keep every string tight and scannable for fast mobile reading and low latency.',
  ].join('\n');

  const prompt = [
    `PATIENT: ${patientLabel}`,
    `POSTPARTUM DAY: Day ${params.daySinceBirth} of 42`,
    `WHO RISK PHASE: ${phase.title.en} (${phase.shortRange.en})`,
    `OUTPUT LANGUAGE: ${langName}`,
    `LAYER 1 DETERMINISTIC WHO DANGER SIGNS CHECKED: ${
      params.triggeredSignSummaries.length > 0 ? params.triggeredSignSummaries.join('; ') : 'None checked'
    }`,
    `SAFETY OVERRIDE ACTIVE: ${params.isRedFlagOverride ? 'YES — URGENCY IS LOCKED TO EMERGENCY' : 'NO'}`,
    `USER DESCRIPTION / REMEDY / MYTH: ${params.symptomText.trim() || '(No free text entered — rely on the checked WHO danger sign(s) above.)'}`,
  ].join('\n');

  let lastError: unknown = null;

  for (const candidate of MODEL_CANDIDATES) {
    const attemptConfigs: Array<{ includeThinking: boolean }> = candidate.thinkingLevel
      ? [{ includeThinking: true }, { includeThinking: false }]
      : [{ includeThinking: false }];

    for (const cfg of attemptConfigs) {
      try {
        const requestPayload: Parameters<typeof ai.interactions.create>[0] = {
          model: candidate.id,
          input: prompt,
          system_instruction: systemInstruction,
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: TRIAGE_RESPONSE_SCHEMA,
          },
          ...(cfg.includeThinking && candidate.thinkingLevel
            ? { generation_config: { thinking_level: candidate.thinkingLevel } }
            : {}),
        };

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 9500);
        let interaction: Awaited<ReturnType<typeof ai.interactions.create>>;
        try {
          interaction = await ai.interactions.create(requestPayload, { signal: controller.signal });
        } finally {
          clearTimeout(timeoutId);
        }

        const rawText = extractTextFromInteraction(
          interaction as {
            output_text?: string;
            steps?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
          },
        );
        if (!rawText) {
          throw new Error(`Model ${candidate.id} returned empty output.`);
        }

        const parsedRaw = JSON.parse(sanitizeJsonText(rawText)) as Partial<ParsedModelOutput>;
        if (
          !isValidUrgency(parsedRaw.urgency) ||
          typeof parsedRaw.headline !== 'string' ||
          typeof parsedRaw.plainExplanation !== 'string' ||
          !parsedRaw.sbar?.situation ||
          !parsedRaw.sbar?.recommendation
        ) {
          throw new Error(`Model ${candidate.id} returned incomplete JSON schema.`);
        }

        const normalized: ParsedModelOutput = {
          urgency: parsedRaw.urgency,
          headline: parsedRaw.headline,
          plainExplanation: parsedRaw.plainExplanation,
          immediateNextSteps: Array.isArray(parsedRaw.immediateNextSteps)
            ? parsedRaw.immediateNextSteps.filter((s): s is string => typeof s === 'string').slice(0, 6)
            : [],
          timingClinicalNote:
            typeof parsedRaw.timingClinicalNote === 'string' && parsedRaw.timingClinicalNote.trim()
              ? parsedRaw.timingClinicalNote
              : phase.focus[params.language],
          mythVsReality: {
            hasMyth: Boolean(parsedRaw.mythVsReality?.hasMyth),
            mythTitle: parsedRaw.mythVsReality?.mythTitle || '',
            realityExplanation: parsedRaw.mythVsReality?.realityExplanation || '',
          },
          sbar: {
            situation: parsedRaw.sbar.situation,
            background: parsedRaw.sbar.background || '',
            assessment: parsedRaw.sbar.assessment || '',
            recommendation: parsedRaw.sbar.recommendation,
            translatedKeyPoints: Array.isArray(parsedRaw.sbar.translatedKeyPoints)
              ? parsedRaw.sbar.translatedKeyPoints.filter((s): s is string => typeof s === 'string').slice(0, 4)
              : [],
          },
          evidenceCitations:
            Array.isArray(parsedRaw.evidenceCitations) && parsedRaw.evidenceCitations.length > 0
              ? parsedRaw.evidenceCitations.slice(0, 4)
              : [
                  {
                    source: 'WHO Recommendations on Maternal and Newborn Care for a Positive Postnatal Experience (2022)',
                    section: 'Postnatal Assessment & Danger Signs',
                    relevance: 'Guides timely identification and referral of maternal and newborn complications across Days 1–42.',
                  },
                ],
        };

        return { parsed: normalized, modelUsed: candidate.id };
      } catch (err) {
        lastError = err;
        const message = err instanceof Error ? err.message : String(err);
        // Only retry same model without thinking_level if the error relates to thinking_level
        if (cfg.includeThinking && /thinking/i.test(message)) {
          continue;
        }
        // Otherwise move straight to next model candidate
        console.warn(`[First42] Model ${candidate.id} failed, trying fallback:`, message.slice(0, 180));
        break;
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('All Gemini Flash triage models failed to respond.');
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Minimal security headers suited for iframe preview
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'first42', geminiConfigured: Boolean(ai) });
  });

  app.post('/api/triage', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Partial<TriageRequest>;
    const validation = validateTriageRequest(body);

    if (!validation.valid) {
      res.status(400).json({
        error: validation.error === 'EMPTY_INPUT'
          ? 'Please select at least one WHO danger sign or describe symptoms.'
          : validation.error || 'Invalid triage request.',
      });
      return;
    }

    const patient = body.patient as PatientType;
    const daySinceBirth = clampPostpartumDay(Number(body.daySinceBirth));
    const language = body.language as LanguageCode;
    const checkedDangerSignIds = Array.isArray(body.checkedDangerSignIds)
      ? body.checkedDangerSignIds.filter((id): id is string => typeof id === 'string')
      : [];
    const symptomText = typeof body.symptomText === 'string' ? body.symptomText.trim() : '';

    // Layer 1: Deterministic safety evaluation BEFORE invoking Gemini
    const evalResult = evaluateDangerSigns(patient, checkedDangerSignIds);
    const triggeredSummaries = evalResult.triggeredSigns.map(
      (sign) => `${sign.whoCode}: ${sign.shortClinicalName}`,
    );

    try {
      const { parsed, modelUsed } = await runGeminiTriage({
        patient,
        daySinceBirth,
        language,
        symptomText,
        triggeredSignSummaries: triggeredSummaries,
        isRedFlagOverride: evalResult.isRedFlagOverride,
      });

      const baseResult = {
        ...parsed,
        patient,
        daySinceBirth,
        language,
        source: 'live' as const,
        modelUsed,
        generatedAtIso: new Date().toISOString(),
      };

      // Hard safety invariant: LLM cannot downgrade EMERGENCY when a WHO danger sign is checked
      const finalResult: TriageResult = enforceSafetyOverride(baseResult, patient, checkedDangerSignIds);
      res.json(finalResult);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upstream triage service error.';
      const statusCode =
        err instanceof Error && 'statusCode' in err && typeof (err as { statusCode?: number }).statusCode === 'number'
          ? (err as { statusCode: number }).statusCode
          : 502;

      console.error('[First42] /api/triage error:', message);
      res.status(statusCode).json({
        error: message,
        redFlagLocked: evalResult.isRedFlagOverride,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`First42 server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start First42 server:', err);
  process.exit(1);
});
