import type { DangerSignDef, LanguageCode, LocalizedText, RiskPhaseDef } from '../types/triage';

export const WHO_DANGER_SIGNS: DangerSignDef[] = [
  // Mother danger signs (WHO 2022 Postnatal Care Guidelines)
  {
    id: 'm_bleeding',
    patient: 'mother',
    shortClinicalName: 'Heavy postpartum vaginal bleeding (>1 pad/hr or large clots)',
    whoCode: 'WHO-PNC-M1',
    label: {
      en: 'Heavy vaginal bleeding (soaking >1 pad/hour or large clots)',
      fr: 'Saignements vaginaux abondants (>1 serviette/heure ou gros caillots)',
      ar: 'نزيف مهبلي غزير (تشبّع أكثر من فوطة/ساعة أو تجلطات دموية كبيرة)',
    },
    immediateAdvice: {
      en: 'Go to emergency obstetric care immediately. Lie flat, keep warm, and save soaked pads to show clinicians.',
      fr: 'Rendez-vous immédiatement aux urgences obstétricales. Allongez-vous, restez au chaud et conservez les serviettes pour évaluation.',
      ar: 'توجّهي فوراً إلى طوارئ التوليد. استلقي بشكل مستوٍ وحافظي على الدفء واحتفظي بالفوط لتقدير كمية الدم.',
    },
  },
  {
    id: 'm_preeclampsia',
    patient: 'mother',
    shortClinicalName: 'Severe headache with blurred vision or upper abdominal pain',
    whoCode: 'WHO-PNC-M2',
    label: {
      en: 'Severe headache with blurred vision or upper belly pain',
      fr: 'Maux de tête intenses avec vision floue ou douleur abdominale haute',
      ar: 'صداع شديد مع تشوّش الرؤية أو ألم أعلى البطن',
    },
    immediateAdvice: {
      en: 'Seek emergency blood pressure evaluation now. Do not wait to see if rest resolves the headache.',
      fr: 'Consultez en urgence pour un contrôle de la tension artérielle. N’attendez pas que le repos calme la douleur.',
      ar: 'اطلبي فحصاً طارئاً لضغط الدم الآن. لا تنتظري تحسّن الصداع بالراحة.',
    },
  },
  {
    id: 'm_fever',
    patient: 'mother',
    shortClinicalName: 'Maternal fever >=38°C, chills, or foul-smelling discharge',
    whoCode: 'WHO-PNC-M3',
    label: {
      en: 'Fever ≥ 38°C / chills / foul-smelling discharge',
      fr: 'Fièvre ≥ 38 °C / frissons / pertes malodorantes',
      ar: 'حمى ≥ 38°م أو قشعريرة أو إفرازات كريهة الرائحة',
    },
    immediateAdvice: {
      en: 'Possible postpartum infection requiring prompt hospital evaluation and IV antibiotics if indicated.',
      fr: 'Risque d’infection post-partum nécessitant une évaluation hospitalière rapide.',
      ar: 'احتمال عدوى بعد الولادة تتطلب تقييماً طبياً عاجلاً في المستشفى.',
    },
  },
  {
    id: 'm_dyspnea',
    patient: 'mother',
    shortClinicalName: 'Chest pain or difficulty breathing',
    whoCode: 'WHO-PNC-M4',
    label: {
      en: 'Chest pain or trouble breathing',
      fr: 'Douleur thoracique ou difficulté à respirer',
      ar: 'ألم في الصدر أو صعوبة في التنفس',
    },
    immediateAdvice: {
      en: 'Call emergency services or go to the nearest ER right away to rule out embolism or cardiac strain.',
      fr: 'Appelez les secours ou allez aux urgences immédiatement pour écarter une embolie ou complication cardiaque.',
      ar: 'اتصلي بالإسعاف أو توجّهي إلى أقرب طوارئ فوراً لاستبعاد الجلطة الرئوية أو مشاكل القلب.',
    },
  },
  {
    id: 'm_dvt',
    patient: 'mother',
    shortClinicalName: 'Painful, swollen, warm, or red calf (possible DVT)',
    whoCode: 'WHO-PNC-M5',
    label: {
      en: 'Painful, swollen, red calf',
      fr: 'Mollet douloureux, gonflé ou rouge',
      ar: 'ألم أو تورّم أو احمرار في عضلة الساق (البطة)',
    },
    immediateAdvice: {
      en: 'Do not massage the leg. Seek urgent emergency evaluation for possible deep vein thrombosis.',
      fr: 'Ne massez pas la jambe. Consultez immédiatement pour écarter une thrombose veineuse profonde.',
      ar: 'لا تدلّكي الساق. اطلبي تقييماً طارئاً فوراً لاستبعاد جلطة الأوردة العميقة.',
    },
  },
  {
    id: 'm_selfharm',
    patient: 'mother',
    shortClinicalName: 'Thoughts of harming self or baby',
    whoCode: 'WHO-PNC-M6',
    label: {
      en: 'Thoughts of harming self or baby',
      fr: 'Pensées de se faire du mal ou de faire du mal au bébé',
      ar: 'أفكار بإيذاء النفس أو المولود',
    },
    immediateAdvice: {
      en: 'You are not alone and this is a treatable medical emergency. Stay with a trusted person and seek immediate emergency mental health care.',
      fr: 'Vous n’êtes pas seule, c’est une urgence médicale qui se soigne. Restez entourée d’un proche et consultez immédiatement.',
      ar: 'لستِ وحدك وهذه حالة طبية طارئة قابلة للعلاج. ابقي مع شخص موثوق واطلبي رعاية طارئة فورية.',
    },
  },

  // Newborn danger signs (WHO 2022 PNC & IMCI Newborn Danger Signs)
  {
    id: 'n_feeding',
    patient: 'newborn',
    shortClinicalName: 'Refusing to feed or too lethargic/sleepy to wake',
    whoCode: 'WHO-IMCI-N1',
    label: {
      en: 'Refusing to feed or too sleepy to wake',
      fr: 'Refuse de téter ou trop somnolent pour se réveiller',
      ar: 'رفض الرضاعة أو خمول شديد وصعوبة في الاستيقاظ',
    },
    immediateAdvice: {
      en: 'Go to emergency pediatric care now. Keep baby skin-to-skin and warm during transport.',
      fr: 'Consultez les urgences pédiatriques immédiatement. Gardez bébé peau à peau et bien au chaud pendant le trajet.',
      ar: 'توجّه فوراً إلى طوارئ الأطفال. حافظ على دفء الطفل بملامسة الجلد للجلد أثناء النقل.',
    },
  },
  {
    id: 'n_breathing',
    patient: 'newborn',
    shortClinicalName: 'Fast breathing (>60 breaths/min) or severe chest indrawing',
    whoCode: 'WHO-IMCI-N2',
    label: {
      en: 'Fast breathing (>60/min) or chest pulling in',
      fr: 'Respiration rapide (>60/min) ou tirage thoracique',
      ar: 'تنفّس سريع (أكثر من 60/دقيقة) أو انسحاب الصدر للداخل',
    },
    immediateAdvice: {
      en: 'Newborn respiratory distress requires urgent hospital evaluation and oxygen monitoring.',
      fr: 'La détresse respiratoire du nouveau-né exige une évaluation hospitalière immédiate.',
      ar: 'ضيق التنفّس عند حديثي الولادة يتطلب تقييماً فورياً في المستشفى ومراقبة الأكسجين.',
    },
  },
  {
    id: 'n_temp',
    patient: 'newborn',
    shortClinicalName: 'Fever (>=38°C) or hypothermia (<35.5°C)',
    whoCode: 'WHO-IMCI-N3',
    label: {
      en: 'Fever (≥ 38°C) or feeling very cold (< 35.5°C)',
      fr: 'Fièvre (≥ 38 °C) ou très froid au toucher (< 35,5 °C)',
      ar: 'حمى (≥ 38°م) أو برودة شديدة في الجسم (< 35.5°م)',
    },
    immediateAdvice: {
      en: 'Temperature instability in a newborn is a primary sign of neonatal sepsis. Seek emergency care now.',
      fr: 'L’instabilité thermique chez le nouveau-né est un signe majeur d’infection grave. Consultez en urgence.',
      ar: 'عدم استقرار الحرارة عند حديث الولادة علامة رئيسية لتعفن الدم. توجّه للطوارئ فوراً.',
    },
  },
  {
    id: 'n_color',
    patient: 'newborn',
    shortClinicalName: 'Cyanosis (bluish/pale lips) or jaundice of palms/soles',
    whoCode: 'WHO-IMCI-N4',
    label: {
      en: 'Bluish/pale lips or yellowing of palms/soles',
      fr: 'Lèvres bleutées/pâles ou jaunissement des paumes/plantes',
      ar: 'ازرقاق أو شحوب الشفتين أو اصفرار الكفين والقدمين',
    },
    immediateAdvice: {
      en: 'Seek emergency hospital care immediately for oxygen or bilirubin assessment.',
      fr: 'Rendez-vous immédiatement aux urgences pour évaluer l’oxygénation ou la bilirubine.',
      ar: 'توجّه فوراً إلى المستشفى لفحص الأكسجين أو مستوى الصفراء في الدم.',
    },
  },
  {
    id: 'n_convulsions',
    patient: 'newborn',
    shortClinicalName: 'Convulsions, spasms, or body stiffness',
    whoCode: 'WHO-IMCI-N5',
    label: {
      en: 'Convulsions or stiffness',
      fr: 'Convulsions ou raideur du corps',
      ar: 'تشنجات أو تيبّس في الجسم',
    },
    immediateAdvice: {
      en: 'Call emergency services immediately. Place baby on their side in a clear safe area; do not place anything in the mouth.',
      fr: 'Appelez immédiatement les secours. Placez bébé sur le côté en sécurité ; ne mettez rien dans la bouche.',
      ar: 'اتصل بالإسعاف فوراً. ضع الطفل على جانبه في مكان آمن ولا تضع شيئاً في فمه.',
    },
  },
  {
    id: 'n_cord',
    patient: 'newborn',
    shortClinicalName: 'Umbilical cord redness, swelling, or pus',
    whoCode: 'WHO-IMCI-N6',
    label: {
      en: 'Umbilical cord redness or pus',
      fr: 'Rougeur ou pus autour du cordon ombilical',
      ar: 'احمرار أو إفراز صديد حول الحبل السري',
    },
    immediateAdvice: {
      en: 'Possible omphalitis (cord infection). Go to a hospital/clinic immediately — do not apply oils, ash, or herbs.',
      fr: 'Risque d’omphalite. Consultez immédiatement — n’appliquez ni huiles, ni cendres, ni herbes.',
      ar: 'احتمال التهاب السرة. توجّه للطبيب فوراً ولا تضع زيوتاً أو أعشاباً أو رماداً على السرة.',
    },
  },
];

export const RISK_PHASES: RiskPhaseDef[] = [
  {
    id: 'phase1',
    startDay: 1,
    endDay: 3,
    shortRange: {
      en: 'Days 1–3',
      fr: 'Jours 1–3',
      ar: 'الأيام 1–3',
    },
    title: {
      en: 'Acute Hemorrhage & Early Sepsis',
      fr: 'Hémorragie aiguë et septicémie précoce',
      ar: 'النزيف الحاد وتسمم الدم المبكر',
    },
    focus: {
      en: 'Highest physiological transition risk immediately after delivery.',
      fr: 'Risque physiologique maximal immédiatement après la naissance.',
      ar: 'أعلى فترة خطورة فسيولوجية مباشرة بعد الولادة.',
    },
    motherContext: {
      en: 'More than half of maternal deaths occur in the first 72 hours, mainly from postpartum hemorrhage, acute eclampsia, or early sepsis.',
      fr: 'Plus de la moitié des décès maternels surviennent dans les 72 premières heures (hémorragie, éclampsie aiguë, infection).',
      ar: 'تحدث أكثر من نصف وفيات الأمهات خلال أول 72 ساعة بسبب النزيف أو تسمم الحمل الحاد أو العدوى.',
    },
    newbornContext: {
      en: 'Early-onset sepsis, respiratory transition difficulties, hypoglycemia, and hypothermia peak within the first 72 hours of life.',
      fr: 'La septicémie précoce, la détresse respiratoire, l’hypoglycémie et l’hypothermie culminent durant les 72 premières heures.',
      ar: 'تبلغ مخاطر العدوى المبكرة وضيق التنفس وانخفاض السكر والحرارة ذروتها في أول 72 ساعة.',
    },
  },
  {
    id: 'phase2',
    startDay: 4,
    endDay: 14,
    shortRange: {
      en: 'Days 4–14',
      fr: 'Jours 4–14',
      ar: 'الأيام 4–14',
    },
    title: {
      en: 'Delayed Preeclampsia, Mastitis & Neonatal Jaundice/Sepsis',
      fr: 'Prééclampsie tardive, mastite et ictère/septicémie néonatale',
      ar: 'تسمم الحمل المتأخر والتهاب الثدي وصفراء/عدوى المولود',
    },
    focus: {
      en: 'Silent danger window after hospital discharge when families are at home.',
      fr: 'Fenêtre critique silencieuse après le retour à la maison.',
      ar: 'فترة حرجة صامتة بعد الخروج من المستشفى والعودة للمنزل.',
    },
    motherContext: {
      en: 'Fluid shifts cause blood pressure spikes leading to delayed postpartum preeclampsia (often Days 4–10), alongside endometritis, DVT, and lactational mastitis.',
      fr: 'Les changements liquidiens provoquent des pics tensionnels (prééclampsie tardive), ainsi que des infections utérines, phlébites ou mastites.',
      ar: 'تغيّرات السوائل قد ترفع ضغط الدم مسببة تسمم حمل متأخر، إضافة إلى التهاب الرحم أو الثدي أو الجلطات.',
    },
    newbornContext: {
      en: 'Late-onset neonatal sepsis, severe jaundice reaching peak bilirubin (Days 5–7), dehydration from feeding difficulties, and cord infections emerge now.',
      fr: 'La septicémie tardive, l’ictère sévère (pic jours 5–7), la déshydratation et les infections ombilicales apparaissent souvent ici.',
      ar: 'تظهر الآن عدوى حديثي الولادة المتأخرة، وذروة الصفراء (الأيام 5–7)، والجفاف أو التهاب السرة.',
    },
  },
  {
    id: 'phase3',
    startDay: 15,
    endDay: 42,
    shortRange: {
      en: 'Days 15–42',
      fr: 'Jours 15–42',
      ar: 'الأيام 15–42',
    },
    title: {
      en: 'Late Complications & Postpartum Mental Health',
      fr: 'Complications tardives et santé mentale post-partum',
      ar: 'المضاعفات المتأخرة والصحة النفسية بعد الولادة',
    },
    focus: {
      en: 'Sustained recovery monitoring, secondary bleeding, and maternal mental well-being.',
      fr: 'Suivi de récupération, saignements secondaires et équilibre psychique.',
      ar: 'متابعة التعافي، النزيف الثانوي، والصحة النفسية للأم.',
    },
    motherContext: {
      en: 'Postpartum depression and anxiety often intensify after Day 14 when sleep debt compounds. Secondary hemorrhage, delayed thromboembolism, and pelvic recovery issues still require vigilance.',
      fr: 'La dépression et l’anxiété post-partum s’intensifient souvent après le jour 14. Saignements secondaires et risque thromboembolique restent présents.',
      ar: 'تزداد أعراض اكتئاب وقلق ما بعد الولادة بعد اليوم 14 مع تراكم الإرهاق، كما تبقى احتمالات النزيف المتأخر قائمة.',
    },
    newbornContext: {
      en: 'Monitor steady weight gain, wet diapers, prolonged jaundice past Day 14 (needs bilirubin check), and any fever ≥ 38°C which remains a pediatric emergency under 28–42 days.',
      fr: 'Surveillez la prise de poids, les couches mouillées, un ictère prolongé (>14 j) et toute fièvre ≥ 38 °C qui reste une urgence.',
      ar: 'راقب زيادة الوزن والحفاضات المبللة والصفراء المستمرة بعد اليوم 14، وتبقى أي حمى ≥ 38°م حالة طارئة.',
    },
  },
];

export const UI_COPY: Record<
  LanguageCode,
  {
    brand: string;
    navTriage: string;
    navDangerSigns: string;
    navTimeline: string;
    navEvidence: string;
    newCheck: string;
    presetsHeading: string;
    presetsSubheading: string;
    patientLabel: string;
    mother: string;
    newborn: string;
    daysLabel: string;
    dayWord: string;
    languageLabel: string;
    dangerSignsHeading: string;
    dangerSignsHint: string;
    checkedCountLabel: (count: number) => string;
    symptomLabel: string;
    symptomPlaceholder: string;
    symptomHelper: string;
    submitButton: string;
    submittingButton: string;
    redFlagBannerTitle: string;
    redFlagBannerBody: string;
    redFlagLockedBadge: string;
    instantPresetLabel: string;
    liveGeminiLabel: string;
    card1Title: string;
    card2Title: string;
    card3Title: string;
    card4Title: string;
    card5Title: string;
    urgencyEmergency: string;
    urgencyUrgent: string;
    urgencyRoutine: string;
    nextStepsTitle: string;
    mythTitle: string;
    realityTitle: string;
    sbarSubtitle: string;
    sbarSituation: string;
    sbarBackground: string;
    sbarAssessment: string;
    sbarRecommendation: string;
    sbarKeyPointsLabel: string;
    copySbar: string;
    copiedSbar: string;
    printPdf: string;
    evidenceSubtitle: string;
    emptyTitle: string;
    emptyBody: string;
    emptyImageAlt: string;
    emptyImageCaption: string;
    disclaimer: string;
    footerEvidenceLink: string;
    validationError: string;
    errorTitle: string;
    tryAgain: string;
    modalTitle: string;
    modalClose: string;
    loadingText: string;
    loadingSubtext: string;
    phaseMarkerPrefix: string;
    ofDays: string;
    clinicalNoteTitle: string;
    safetyGuarantee: string;
    resetSelection: string;
  }
> = {
  en: {
    brand: 'First42',
    navTriage: 'Triage',
    navDangerSigns: 'Danger Signs',
    navTimeline: 'Risk Timeline',
    navEvidence: 'Evidence & Safety',
    newCheck: 'New Check',
    presetsHeading: 'Instant Clinical Presets',
    presetsSubheading: 'Load a realistic Day 1–42 case immediately, or enter custom symptoms below for live assessment.',
    patientLabel: 'Patient',
    mother: 'Mother',
    newborn: 'Newborn',
    daysLabel: 'Days since birth',
    dayWord: 'Day',
    languageLabel: 'Output language',
    dangerSignsHeading: 'WHO 2022 Danger Signs',
    dangerSignsHint: 'Tap any present sign. Checking even one triggers an immediate Emergency Override.',
    checkedCountLabel: (n) => `${n} red flag${n === 1 ? '' : 's'} checked`,
    symptomLabel: 'Describe symptoms or a local remedy / myth',
    symptomPlaceholder:
      'Example: Severe headache since morning and blurred vision, or a relative suggested stopping breastfeeding because my breast feels hot and red...',
    symptomHelper: 'Custom descriptions are evaluated live using the Hybrid Safety Engine. Avoid entering names or ID numbers.',
    submitButton: 'Run Triage Assessment',
    submittingButton: 'Assessing safely…',
    redFlagBannerTitle: 'WHO RED-FLAG OVERRIDE — SEEK EMERGENCY CARE NOW',
    redFlagBannerBody:
      'Deterministic safety rule triggered before AI review. One or more official WHO 2022 postnatal danger signs are checked. Final urgency is locked to Emergency and cannot be downgraded.',
    redFlagLockedBadge: 'Locked to Emergency · Safety Rule',
    instantPresetLabel: 'Instant Clinical Preset',
    liveGeminiLabel: 'Live Gemini Triage',
    card1Title: 'Triage Verdict',
    card2Title: 'Day 1–42 Risk Window',
    card3Title: 'Myth vs. Clinical Reality',
    card4Title: 'Hospital-Grade SBAR Handoff',
    card5Title: 'Evidence & Clinical Alignment',
    urgencyEmergency: 'EMERGENCY — Go Now',
    urgencyUrgent: 'URGENT — See Clinician Within 24h',
    urgencyRoutine: 'ROUTINE RECOVERY — Monitor at Home',
    nextStepsTitle: 'Immediate next steps',
    mythTitle: 'Common belief or myth',
    realityTitle: 'Clinical reality',
    sbarSubtitle: 'Structured in standard clinical English so you can hand this screen directly to a midwife or emergency doctor.',
    sbarSituation: 'S · Situation',
    sbarBackground: 'B · Background',
    sbarAssessment: 'A · Assessment',
    sbarRecommendation: 'R · Recommendation',
    sbarKeyPointsLabel: 'Translated summary for the patient',
    copySbar: 'Copy SBAR',
    copiedSbar: 'Copied SBAR',
    printPdf: 'Print / Save PDF',
    evidenceSubtitle: 'WHO guidelines aligned to this assessment',
    emptyTitle: 'Calm, structured triage for the first 42 days',
    emptyBody:
      'More than half of maternal and newborn complications occur after birth—often right after going home. Choose an instant preset above or describe symptoms on the left to receive plain-language guidance and a hospital-ready SBAR summary.',
    emptyImageAlt: 'Midwife gently supporting a mother holding her swaddled newborn in a sunlit room',
    emptyImageCaption: 'WHO 2022 · Positive Postnatal Experience',
    disclaimer:
      'First42 is a triage education and clinical handoff tool aligned with WHO 2022 Postnatal Care Guidelines. It does not replace emergency care or a licensed clinician.',
    footerEvidenceLink: 'Evidence & Safety Architecture',
    validationError: 'Please check at least one WHO danger sign or describe the symptoms before running an assessment.',
    errorTitle: 'Unable to complete live triage',
    tryAgain: 'Try again',
    modalTitle: 'Evidence & Safety Architecture',
    modalClose: 'Close',
    loadingText: 'Running live clinical assessment…',
    loadingSubtext: 'Cross-checking symptoms against WHO 2022 postnatal phases and preparing your SBAR handoff card.',
    phaseMarkerPrefix: 'Current day:',
    ofDays: 'of 42 days',
    clinicalNoteTitle: 'Why timing matters on this day',
    safetyGuarantee: 'Layer 1 rules run instantaneously at 0ms without AI.',
    resetSelection: 'Clear checks',
  },
  fr: {
    brand: 'First42',
    navTriage: 'Triage',
    navDangerSigns: 'Signes d’alerte',
    navTimeline: 'Calendrier',
    navEvidence: 'Preuves & Sécurité',
    newCheck: 'Nouveau bilan',
    presetsHeading: 'Scénarios cliniques instantanés',
    presetsSubheading: 'Chargez immédiatement un cas réaliste (Jours 1–42) ou décrivez vos symptômes ci-dessous.',
    patientLabel: 'Patient',
    mother: 'Mère',
    newborn: 'Nouveau-né',
    daysLabel: 'Jours depuis la naissance',
    dayWord: 'Jour',
    languageLabel: 'Langue d’affichage',
    dangerSignsHeading: 'Signes de danger OMS 2022',
    dangerSignsHint: 'Sélectionnez tout signe présent. Un seul signe déclenche une alerte d’urgence immédiate.',
    checkedCountLabel: (n) => `${n} signe${n === 1 ? '' : 's'} coché${n === 1 ? '' : 's'}`,
    symptomLabel: 'Décrivez les symptômes ou une croyance / remède',
    symptomPlaceholder:
      'Exemple : Mal de tête intense depuis ce matin avec vision floue, ou on m’a conseillé d’arrêter d’allaiter car mon sein est chaud et rouge...',
    symptomHelper: 'Les textes libres sont évalués en direct par le moteur hybride. Évitez d’indiquer des noms ou numéros.',
    submitButton: 'Lancer l’évaluation',
    submittingButton: 'Évaluation en cours…',
    redFlagBannerTitle: 'ALERTE ROUGE OMS — CONSULTEZ EN URGENCE MAINTENANT',
    redFlagBannerBody:
      'Règle de sécurité déterministe déclenchée sans attendre l’IA. Un ou plusieurs signes de danger OMS 2022 sont cochés. Le niveau reste verrouillé en Urgence.',
    redFlagLockedBadge: 'Verrouillé Urgence · Règle OMS',
    instantPresetLabel: 'Préréglage clinique instantané',
    liveGeminiLabel: 'Triage Gemini en direct',
    card1Title: 'Verdict de triage',
    card2Title: 'Fenêtre de risque J1–J42',
    card3Title: 'Mythe vs. Réalité clinique',
    card4Title: 'Transmission SBAR (Hôpital)',
    card5Title: 'Preuves et alignement OMS',
    urgencyEmergency: 'URGENCE VITALE — Allez-y maintenant',
    urgencyUrgent: 'URGENT — Consulter sous 24 h',
    urgencyRoutine: 'SUIVI HABITUEL — Surveiller à domicile',
    nextStepsTitle: 'Prochaines étapes immédiates',
    mythTitle: 'Idée reçue ou mythe fréquent',
    realityTitle: 'Réalité clinique',
    sbarSubtitle: 'Rédigé en anglais médical standard pour transmission directe à une sage-femme ou un médecin urgentiste.',
    sbarSituation: 'S · Situation',
    sbarBackground: 'B · Background',
    sbarAssessment: 'A · Assessment',
    sbarRecommendation: 'R · Recommendation',
    sbarKeyPointsLabel: 'Points clés traduits en français',
    copySbar: 'Copier SBAR',
    copiedSbar: 'SBAR copié',
    printPdf: 'Imprimer / PDF',
    evidenceSubtitle: 'Références OMS alignées sur cette évaluation',
    emptyTitle: 'Un triage calme et structuré pour les 42 premiers jours',
    emptyBody:
      'Plus de la moitié des complications maternelles et néonatales surviennent après la naissance. Choisissez un scénario instantané ci-dessus ou décrivez des symptômes à gauche.',
    emptyImageAlt: 'Sage-femme accompagnant avec douceur une mère tenant son nouveau-né dans une pièce lumineuse',
    emptyImageCaption: 'OMS 2022 · Expérience postnatale positive',
    disclaimer:
      'First42 est un outil d’éducation au triage et de transmission clinique aligné sur les recommandations OMS 2022. Il ne remplace pas les soins d’urgence ni un professionnel de santé.',
    footerEvidenceLink: 'Architecture de sécurité et preuves',
    validationError: 'Veuillez cocher au moins un signe de danger OMS ou décrire les symptômes.',
    errorTitle: 'Impossible de terminer le triage en direct',
    tryAgain: 'Réessayer',
    modalTitle: 'Preuves & Architecture de sécurité',
    modalClose: 'Fermer',
    loadingText: 'Évaluation clinique en direct…',
    loadingSubtext: 'Vérification des phases postnatales OMS 2022 et préparation du résumé SBAR.',
    phaseMarkerPrefix: 'Jour actuel :',
    ofDays: 'sur 42 jours',
    clinicalNoteTitle: 'Pourquoi ce jour est important',
    safetyGuarantee: 'Les règles OMS de niveau 1 s’exécutent en 0 ms sans IA.',
    resetSelection: 'Tout décocher',
  },
  ar: {
    brand: 'First42',
    navTriage: 'الفرز',
    navDangerSigns: 'علامات الخطر',
    navTimeline: 'الجدول الزمني',
    navEvidence: 'الأدلة والسلامة',
    newCheck: 'فحص جديد',
    presetsHeading: 'حالات سريرية فورية',
    presetsSubheading: 'اختر حالة واقعية من اليوم 1 إلى 42 فوراً، أو أدخل الأعراض أدناه لتقييم مباشر.',
    patientLabel: 'المريض',
    mother: 'الأم',
    newborn: 'المولود',
    daysLabel: 'الأيام منذ الولادة',
    dayWord: 'اليوم',
    languageLabel: 'لغة العرض',
    dangerSignsHeading: 'علامات الخطر لمنظمة الصحة العالمية 2022',
    dangerSignsHint: 'اضغط على أي علامة ظاهرة. اختيار علامة واحدة يفعّل تنبيه الطوارئ فوراً.',
    checkedCountLabel: (n) => `تم تحديد ${n} علامة خطر`,
    symptomLabel: 'صف الأعراض أو اعتقاداً / علاجاً شعبياً',
    symptomPlaceholder:
      'مثال: صداع شديد منذ الصباح مع تشوش الرؤية، أو نُصحت بإيقاف الرضاعة الطبيعية لأن الثدي أحمر وساخن...',
    symptomHelper: 'يتم تقييم الأوصاف الحرة مباشرة عبر محرك السلامة الهجين. تجنّب إدخال الأسماء أو أرقام الهوية.',
    submitButton: 'بدء تقييم الفرز',
    submittingButton: 'جارٍ التقييم بأمان…',
    redFlagBannerTitle: 'تجاوز الخطر الأحمر (WHO) — اطلب الرعاية الطارئة الآن',
    redFlagBannerBody:
      'تم تفعيل قاعدة السلامة الحتمية فوراً قبل الذكاء الاصطناعي. تم تحديد واحدة أو أكثر من علامات الخطر الرسمية لمنظمة الصحة العالمية 2022. تم قفل النتيجة على حالة طارئة ولا يمكن خفضها.',
    redFlagLockedBadge: 'مقفول على طوارئ · قاعدة سلامة',
    instantPresetLabel: 'حالة سريرية فورية',
    liveGeminiLabel: 'فرز Gemini مباشر',
    card1Title: 'نتيجة الفرز',
    card2Title: 'نافذة الخطر (الأيام 1–42)',
    card3Title: 'الخرافة مقابل الحقيقة السريرية',
    card4Title: 'ملخص التسليم الطبي (SBAR)',
    card5Title: 'الأدلة والتوافق السريري',
    urgencyEmergency: 'طوارئ — توجّه فوراً',
    urgencyUrgent: 'عاجل — راجع الطبيب خلال 24 ساعة',
    urgencyRoutine: 'تعافٍ روتيني — مراقبة منزلية',
    nextStepsTitle: 'الخطوات الفورية التالية',
    mythTitle: 'اعتقاد شائع أو خرافة',
    realityTitle: 'الحقيقة السريرية',
    sbarSubtitle: 'مكتوب باللغة الإنجليزية الطبية القياسية لتسليمه مباشرة إلى القابلة أو طبيب الطوارئ.',
    sbarSituation: 'S · الوضع (Situation)',
    sbarBackground: 'B · الخلفية (Background)',
    sbarAssessment: 'A · التقييم (Assessment)',
    sbarRecommendation: 'R · التوصية (Recommendation)',
    sbarKeyPointsLabel: 'ملخص النقاط الرئيسية بالعربية',
    copySbar: 'نسخ SBAR',
    copiedSbar: 'تم نسخ SBAR',
    printPdf: 'طباعة / حفظ PDF',
    evidenceSubtitle: 'إرشادات منظمة الصحة العالمية المرتبطة بهذا التقييم',
    emptyTitle: 'فرز هادئ ومنظم لأول 42 يوماً بعد الولادة',
    emptyBody:
      'تحدث أكثر من نصف مضاعفات الأمهات وحديثي الولادة بعد الولادة، وغالباً بعد العودة للمنزل. اختر حالة فورية أعلاه أو صف الأعراض للحصول على إرشادات واضحة وملخص SBAR جاهز للمستشفى.',
    emptyImageAlt: 'قابلة تساند بلطف أماً تحمل مولودها الملفوف في غرفة مضيئة بنور الشمس',
    emptyImageCaption: 'منظمة الصحة العالمية 2022 · رعاية ما بعد الولادة',
    disclaimer:
      'تطبيق First42 أداة توعوية للفرز والتسليم السريري متوافقة مع إرشادات منظمة الصحة العالمية 2022 لما بعد الولادة، ولا يُغني عن الرعاية الطارئة أو الطبيب المرخّص.',
    footerEvidenceLink: 'الأدلة وبنية السلامة',
    validationError: 'يرجى تحديد علامة خطر واحدة على الأقل أو وصف الأعراض قبل بدء التقييم.',
    errorTitle: 'تعذّر إكمال الفرز المباشر',
    tryAgain: 'إعادة المحاولة',
    modalTitle: 'الأدلة وبنية السلامة الهجينة',
    modalClose: 'إغلاق',
    loadingText: 'جارٍ إجراء التقييم السريري المباشر…',
    loadingSubtext: 'تتم مطابقة الأعراض مع مراحل ما بعد الولادة وإعداد ملخص SBAR الطبي.',
    phaseMarkerPrefix: 'اليوم الحالي:',
    ofDays: 'من 42 يوماً',
    clinicalNoteTitle: 'لماذا يهم التوقيت في هذا اليوم',
    safetyGuarantee: 'تعمل قواعد المستوى الأول فوراً خلال 0 مللي ثانية بدون ذكاء اصطناعي.',
    resetSelection: 'مسح التحديد',
  },
};

export const EVIDENCE_STATS: Array<{
  metric: string;
  label: LocalizedText;
  source: string;
}> = [
  {
    metric: '287,000',
    label: {
      en: 'Annual maternal deaths globally (WHO 2020 estimates), mostly preventable with timely postpartum recognition.',
      fr: 'Décès maternels annuels dans le monde (OMS), majoritairement évitables par une détection précoce.',
      ar: 'وفاة أمومية سنوياً عالمياً (تقديرات منظمة الصحة العالمية)، معظمها يمكن الوقاية منه بالكشف المبكر.',
    },
    source: 'WHO Maternal Mortality Fact Sheet',
  },
  {
    metric: '42 days',
    label: {
      en: 'Defined postpartum period requiring structured clinical vigilance across three distinct physiological risk windows.',
      fr: 'Période post-partum définie exigeant une vigilance structurée sur trois fenêtres physiologiques distinctes.',
      ar: 'فترة ما بعد الولادة المعتمدة والتي تتطلب متابعة دقيقة عبر ثلاث مراحل فسيولوجية مختلفة.',
    },
    source: 'WHO 2022 PNC Guidelines',
  },
  {
    metric: '48–72 h',
    label: {
      en: 'Over half of all maternal and neonatal deaths happen during delivery and the first 3 days, followed by a delayed peak during Days 4–14.',
      fr: 'Plus de la moitié des décès surviennent lors de l’accouchement et des 3 premiers jours, puis un pic tardif jours 4–14.',
      ar: 'تقع أكثر من نصف الوفيات خلال الولادة وأول 3 أيام، ثم تظهر موجة مضاعفات متأخرة في الأيام 4–14.',
    },
    source: 'WHO Every Newborn Action Plan',
  },
];

export function getLocalizedText(text: LocalizedText, lang: LanguageCode): string {
  return text[lang] || text.en;
}
