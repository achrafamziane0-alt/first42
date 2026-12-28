# First42

**Live Demo:** https://first42.onrender.com

**A postpartum and newborn triage companion for the critical first 42 days after birth.**
Built for **HackTheCure** (Maternal, Child & Reproductive Health Track).

## Why First42 Exists
According to the World Health Organization (WHO), more than half of maternal deaths and a large share of newborn deaths happen during the postnatal period—the first 42 days after birth. Most families leave the hospital within 24 to 48 hours and have to judge warning signs at home, often navigating language barriers, delayed follow-up, and unsafe folk advice.

First42 helps mothers and family members recognize WHO danger signs immediately, understand how risk shifts across Days 1–42, debunk common postpartum myths respectfully, and generate a structured medical **SBAR** handoff card ready to show a midwife or ER clinician.

## Hybrid Safety Architecture (Zero-Hallucination Red Flags)
LLMs should never be solely responsible for deciding whether a postpartum symptom is a life-threatening emergency. First42 uses a two-layer engine:

1. **Layer 1 — Deterministic WHO Rules (0ms, No AI):** Official danger signs from the *WHO 2022 Postnatal Care Guidelines* and *WHO IMCI Newborn Danger Signs* are enforced directly in code on both the client and backend (`first42/src/utils/triageRules.ts`). Selecting any red flag immediately triggers an Emergency Override banner and locks the final urgency level to `EMERGENCY` so the AI can never downgrade it.
2. **Layer 2 — Structured Gemini Triage:** For symptom context, myth-busting, multilingual support (English, French, and Arabic with automatic RTL), and generating the hospital-grade SBAR summary, the Express backend calls Gemini Flash models with strict JSON schema validation and automatic fallback.

## Clinical Sources
- World Health Organization (2022). *WHO Recommendations on Maternal and Newborn Care for a Positive Postnatal Experience.*
- World Health Organization. *Integrated Management of Childhood Illness (IMCI) — Newborn Danger Signs.*

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express, `@google/genai`
- **Testing:** Deterministic triage safety unit tests (`first42/src/utils/triageRules.test.ts`)

*Disclaimer: First42 is a triage education and clinical handoff tool aligned with WHO 2022 Postnatal Care Guidelines. It does not diagnose medical conditions or replace emergency care or a licensed clinician.*
