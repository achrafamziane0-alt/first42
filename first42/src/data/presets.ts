import type { PresetCase } from '../types/triage';

export const CLINICAL_PRESETS: PresetCase[] = [
  {
    id: 'preset_m_preeclampsia',
    patient: 'mother',
    daySinceBirth: 4,
    checkedDangerSignIds: ['m_preeclampsia'],
    urgency: 'EMERGENCY',
    label: {
      en: 'Mother · Day 4 — Postpartum Preeclampsia',
      fr: 'Mère · Jour 4 — Prééclampsie post-partum',
      ar: 'الأم · اليوم 4 — تسمم الحمل بعد الولادة',
    },
    subtitle: {
      en: 'Severe headache, blurred vision, swollen hands',
      fr: 'Céphalées intenses, vision floue, mains gonflées',
      ar: 'صداع شديد، تشوش الرؤية، تورم اليدين',
    },
    symptomText: {
      en: 'Severe throbbing headache since waking up that did not go away after resting, blurred vision with spots, and sudden swelling in both hands. My aunt said headaches after birth are just fatigue from breastfeeding.',
      fr: 'Mal de tête intense depuis le réveil qui ne passe pas au repos, vision floue avec points lumineux et gonflement soudain des mains. Ma tante dit que c’est juste de la fatigue.',
      ar: 'صداع شديد نابض منذ الاستيقاظ لم يختفِ بالراحة، مع تشوش في الرؤية وتورم مفاجئ في اليدين. أخبرتني قريبتي أن الصداع بعد الولادة مجرد إرهاق من الرضاعة.',
    },
    result: {
      en: {
        urgency: 'EMERGENCY',
        headline: 'Possible delayed postpartum preeclampsia — urgent blood pressure care needed now',
        plainExplanation:
          'A severe headache that does not improve with rest, paired with blurred vision and sudden hand swelling on Day 4, is a classic warning pattern for high blood pressure after birth (postpartum preeclampsia). It can occur even if blood pressure was normal during pregnancy and requires immediate hospital evaluation — it is not a definitive diagnosis until a clinician checks blood pressure and lab tests.',
        immediateNextSteps: [
          'Go immediately to an emergency obstetric unit or maternity ER. Do not drive yourself.',
          'Ask the triage desk for an urgent blood pressure check within 15 minutes and mention Day 4 postpartum + visual changes.',
          'Have someone stay with you and monitor for worsening pain under the right ribs, shortness of breath, or seizures.',
          'Bring your birth discharge papers and any current medications.',
        ],
        timingClinicalNote:
          'Days 4–14 represent the peak window for delayed postpartum preeclampsia. After delivery, large volumes of fluid move back into the bloodstream, which can abruptly elevate blood pressure after a mother has already gone home.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '"Headaches after birth are just normal fatigue from breastfeeding and lack of sleep."',
          realityExplanation:
            'While mild tiredness is common, a severe headache accompanied by blurred vision, flashing lights, or sudden swelling in the hands or face is never just fatigue. High blood pressure affects tiny blood vessels in the brain, eyes, and liver — timely magnesium sulfate and blood pressure therapy prevents stroke and seizures.',
        },
        sbar: {
          situation:
            'Postpartum Day 4 mother presenting with acute severe persistent headache, blurred vision/visual disturbances, and acute bilateral hand edema. Deterministic WHO red flag (WHO-PNC-M2) triggered.',
          background:
            '4 days post-delivery, currently at home. No home BP reading reported. Family initially attributed headache to postpartum fatigue. Maternal warning sign checked via First42 screening.',
          assessment:
            'High suspicion for delayed-onset postpartum preeclampsia / severe gestational hypertension pending immediate objective evaluation (BP, urine protein/PCR, CBC, CMP/LFTs). Cannot be managed at home.',
          recommendation:
            'Immediate ED/obstetric triage transfer for urgent serial blood pressure measurements, preeclampsia lab panel, neurological assessment, and initiation of antihypertensive / seizure prophylaxis per hospital protocol if elevated.',
        },
        evidenceCitations: [
          {
            source: 'WHO Recommendations on Maternal and Newborn Care for a Positive Postnatal Experience (2022)',
            section: 'Rec. 1–4 · Assessment of Maternal Danger Signs',
            relevance: 'Classifies severe headache with visual changes or epigastric pain in the postnatal period as an immediate emergency referral criterion.',
          },
          {
            source: 'WHO Recommendations for Prevention and Treatment of Pre-eclampsia and Eclampsia',
            section: 'Postpartum Hypertension Surveillance',
            relevance: 'Notes that de novo or worsening preeclampsia commonly emerges between 48 hours and 10 days after delivery and requires rapid blood pressure stabilization.',
          },
        ],
      },
      fr: {
        urgency: 'EMERGENCY',
        headline: 'Suspicion de prééclampsie post-partum tardive — contrôle tensionnel urgent',
        plainExplanation:
          'Un mal de tête intense qui ne cède pas au repos, associé à une vision floue et un gonflement soudain des mains au jour 4, évoque une poussée d’hypertension post-partum (prééclampsie tardive). Cela peut survenir même après une grossesse normale et nécessite une évaluation immédiate à l’hôpital.',
        immediateNextSteps: [
          'Rendez-vous immédiatement aux urgences obstétricales. Ne conduisez pas vous-même.',
          'Demandez une mesure urgente de la tension artérielle dès l’arrivée en précisant Jour 4 post-partum et troubles visuels.',
          'Restez accompagnée pendant le trajet et surveillez toute douleur sous les côtes droites ou gêne respiratoire.',
          'Emportez votre compte rendu de sortie de maternité et vos médicaments actuels.',
        ],
        timingClinicalNote:
          'La période Jours 4–14 est le pic typique de la prééclampsie post-partum tardive. Les mouvements liquidiens après l’accouchement peuvent faire monter brutalement la tension après le retour à domicile.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '« Les maux de tête après l’accouchement sont juste de la fatigue normale. »',
          realityExplanation:
            'La fatigue est fréquente, mais une céphalée sévère avec vision floue ou œdème brutal des mains ne doit jamais être banalisée. Une hypertension sévère affecte les vaisseaux du cerveau et des yeux ; un traitement rapide protège contre l’éclampsie.',
        },
        sbar: {
          situation:
            'Postpartum Day 4 mother presenting with acute severe persistent headache, blurred vision/visual disturbances, and acute bilateral hand edema. Deterministic WHO red flag (WHO-PNC-M2) triggered.',
          background:
            '4 days post-delivery, currently at home. No home BP reading reported. Family initially attributed headache to postpartum fatigue. Maternal warning sign checked via First42 screening.',
          assessment:
            'High suspicion for delayed-onset postpartum preeclampsia / severe gestational hypertension pending immediate objective evaluation (BP, urine protein/PCR, CBC, CMP/LFTs). Cannot be managed at home.',
          recommendation:
            'Immediate ED/obstetric triage transfer for urgent serial blood pressure measurements, preeclampsia lab panel, neurological assessment, and initiation of antihypertensive / seizure prophylaxis per hospital protocol if elevated.',
          translatedKeyPoints: [
            'Mère à J4 post-partum avec céphalées sévères, troubles visuels et œdème des mains (signe OMS-M2).',
            'Suspicion élevée de prééclampsie post-partum tardive nécessitant une prise en charge hospitalière immédiate.',
            'Demander une prise de tension artérielle en urgence et un bilan biologique adapté.',
          ],
        },
        evidenceCitations: [
          {
            source: 'Recommandations OMS 2022 pour une expérience postnatale positive',
            section: 'Rec. 1–4 · Évaluation des signes de danger maternels',
            relevance: 'Classe les céphalées sévères avec troubles visuels en critère de référence d’urgence immédiate.',
          },
          {
            source: 'OMS · Prévention et traitement de la prééclampsie et de l’éclampsie',
            section: 'Surveillance de l’hypertension post-partum',
            relevance: 'Souligne le risque de pic tensionnel entre 48 heures et 10 jours après l’accouchement.',
          },
        ],
      },
      ar: {
        urgency: 'EMERGENCY',
        headline: 'اشتباه تسمم حمل متأخر بعد الولادة — يلزم فحص ضغط الدم فوراً',
        plainExplanation:
          'الصداع الشديد المستمر مع تشوش الرؤية والتورم المفاجئ في اليدين في اليوم الرابع علامة تحذيرية كلاسيكية لارتفاع ضغط الدم بعد الولادة (تسمم الحمل المتأخر). قد يحدث ذلك حتى لو كان ضغط الدم طبيعياً أثناء الحمل، ويتطلب تقييماً طبياً فورياً في المستشفى.',
        immediateNextSteps: [
          'توجّهي فوراً إلى طوارئ التوليد أو المستشفى. لا تقودي السيارة بنفسك.',
          'اطلبي عند الاستقبال قياس ضغط الدم بشكل عاجل واذكري أنك في اليوم الرابع بعد الولادة مع تشوش رؤية.',
          'اصطحبي مرافقاً وراقبي ظهور ألم أعلى البطن أو ضيق التنفس.',
          'أحضري أوراق الخروج من المستشفى وقائمة الأدوية الحالية.',
        ],
        timingClinicalNote:
          'تمثل الأيام 4–14 ذروة حدوث تسمم الحمل المتأخر. بعد الولادة تعود السوائل تدريجياً إلى مجرى الدم مما قد يسبب ارتفاعاً مفاجئاً في ضغط الدم بعد العودة للمنزل.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '«الصداع بعد الولادة مجرد إرهاق طبيعي بسبب قلة النوم والرضاعة.»',
          realityExplanation:
            'التعب شائع بعد الولادة، لكن الصداع الشديد المصحوب بتشوش الرؤية أو تورم اليدين لا يُعد إرهاقاً عابراً أبداً. ارتفاع ضغط الدم يضغط على الأوعية الدقيقة في الدماغ والعين، والعلاج المبكر يقي من التشنجات والمضاعفات الخطيرة.',
        },
        sbar: {
          situation:
            'Postpartum Day 4 mother presenting with acute severe persistent headache, blurred vision/visual disturbances, and acute bilateral hand edema. Deterministic WHO red flag (WHO-PNC-M2) triggered.',
          background:
            '4 days post-delivery, currently at home. No home BP reading reported. Family initially attributed headache to postpartum fatigue. Maternal warning sign checked via First42 screening.',
          assessment:
            'High suspicion for delayed-onset postpartum preeclampsia / severe gestational hypertension pending immediate objective evaluation (BP, urine protein/PCR, CBC, CMP/LFTs). Cannot be managed at home.',
          recommendation:
            'Immediate ED/obstetric triage transfer for urgent serial blood pressure measurements, preeclampsia lab panel, neurological assessment, and initiation of antihypertensive / seizure prophylaxis per hospital protocol if elevated.',
          translatedKeyPoints: [
            'أم في اليوم الرابع بعد الولادة تعاني من صداع شديد وتشوش رؤية وتورم باليدين (علامة WHO-M2).',
            'اشتباه مرتفع بتسمم الحمل المتأخر ويتطلب تقييماً طارئاً فورياً في المستشفى.',
            'يُطلب قياس عاجل لضغط الدم وإجراء الفحوصات المخبرية اللازمة.',
          ],
        },
        evidenceCitations: [
          {
            source: 'توصيات منظمة الصحة العالمية 2022 لرعاية الأم والمولود بعد الولادة',
            section: 'تقييم علامات الخطر للأم',
            relevance: 'تصنّف الصداع الشديد المصحوب بتشوش الرؤية كحالة إحالة طارئة فورية.',
          },
          {
            source: 'إرشادات منظمة الصحة العالمية لتسمم الحمل والارتعاج',
            section: 'مراقبة ضغط الدم بعد الولادة',
            relevance: 'تشير إلى شيوع ظهور ارتفاع الضغط المفاجئ بين اليوم 2 واليوم 10 بعد الولادة.',
          },
        ],
      },
    },
  },
  {
    id: 'preset_n_sepsis',
    patient: 'newborn',
    daySinceBirth: 6,
    checkedDangerSignIds: ['n_feeding', 'n_temp'],
    urgency: 'EMERGENCY',
    label: {
      en: 'Newborn · Day 6 — Neonatal Sepsis Signs',
      fr: 'Nouveau-né · Jour 6 — Signes de septicémie néonatale',
      ar: 'المولود · اليوم 6 — علامات تعفن الدم',
    },
    subtitle: {
      en: 'Lethargic baby, refusing feeds, 38.4°C fever',
      fr: 'Bébé léthargique, refuse de téter, fièvre 38,4 °C',
      ar: 'خمول شديد، رفض الرضاعة، حرارة 38.4°م',
    },
    symptomText: {
      en: 'Our 6-day-old baby has been unusually sleepy and hard to wake for the last 5 hours, refused the last two feeds, and feels very warm with a rectal/axillary thermometer reading of 38.4°C. Someone told us to give herbal tea and wait until morning.',
      fr: 'Notre bébé de 6 jours est anormalement somnolent depuis 5 heures, a refusé les deux dernières tétées et a une température de 38,4 °C. On nous a dit de donner une tisane et d’attendre demain.',
      ar: 'مولودنا بعمر 6 أيام يبدو خاملاً جداً ويصعب إيقاظه منذ 5 ساعات، رفض آخر رضعتين، ودرجة حرارته 38.4°م. نصحنا أحد الأقارب بإعطائه أعشاباً والانتظار حتى الصباح.',
    },
    result: {
      en: {
        urgency: 'EMERGENCY',
        headline: 'High concern for possible neonatal infection — go to pediatric emergency now',
        plainExplanation:
          'Any fever of 38°C or higher in a newborn under 28 days old — especially paired with poor feeding and lethargy — is treated as a serious medical emergency until a hospital rules out neonatal sepsis. Newborns have immature immune systems and can worsen within hours, so waiting until morning is unsafe.',
        immediateNextSteps: [
          'Take the baby immediately to the nearest hospital pediatric emergency department.',
          'Keep the baby warm and skin-to-skin during transport (do not bundle excessively in heavy blankets that trap heat).',
          'Do NOT give herbal tea, water, honey, or fever-reducing syrups like paracetamol/ibuprofen without hospital direction.',
          'Tell the emergency triage nurse immediately: "6-day-old newborn, 38.4°C fever, refusing feeds, lethargic."',
        ],
        timingClinicalNote:
          'Days 4–14 fall in the peak window for late-onset neonatal sepsis and severe dehydration. Newborn feeding energy and temperature stability are the earliest bedside indicators clinicians monitor.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '"Herbal tea and waiting until morning will help a newborn’s fever pass."',
          realityExplanation:
            'Newborns under 6 months should never receive herbal teas or plain water — these can dangerously lower sodium levels, delay life-saving antibiotics, and worsen infection. Fever ≥ 38°C in a 6-day-old always requires immediate emergency medical assessment.',
        },
        sbar: {
          situation:
            '6-day-old neonate presenting with axillary/measured fever of 38.4°C, lethargy (difficult to arouse), and refusal of two consecutive feeds (~5 hours). Deterministic WHO red flags (WHO-IMCI-N1, WHO-IMCI-N3) triggered.',
          background:
            'Day 6 of life, currently at home. Family advised by relative to administer herbal tea and delay care until morning (held; instructed not to give oral remedies).',
          assessment:
            'Critical risk for possible serious bacterial infection / late-onset neonatal sepsis or meningitis. Immediate evaluation required; fever ≥38°C in neonate mandates full sepsis workup consideration.',
          recommendation:
            'Immediate pediatric ED stabilization: rapid vitals including respiratory rate and SpO2, blood glucose, full sepsis evaluation per neonatal fever protocol, and prompt empiric parenteral antibiotics without delay.',
        },
        evidenceCitations: [
          {
            source: 'WHO IMCI Newborn Danger Signs & Management of Possible Serious Bacterial Infection (PSBI)',
            section: 'Young Infants (0–59 Days) · Danger Sign Recognition',
            relevance: 'Temperature ≥ 38°C, poor feeding, and lethargy/unresponsiveness are core WHO emergency indicators requiring immediate hospital referral.',
          },
          {
            source: 'WHO Recommendations on Maternal and Newborn Care for a Positive Postnatal Experience (2022)',
            section: 'Newborn Danger Sign Screening & Exclusive Breastfeeding',
            relevance: 'Recommends exclusive breastmilk (no herbal teas or water) and immediate emergency referral for any single neonatal danger sign.',
          },
        ],
      },
      fr: {
        urgency: 'EMERGENCY',
        headline: 'Suspicion d’infection néonatale grave — urgences pédiatriques immédiatement',
        plainExplanation:
          'Toute fièvre ≥ 38 °C chez un nouveau-né de moins de 28 jours — surtout avec refus de téter et somnolence — est une urgence médicale absolue jusqu’à exclusion d’une septicémie néonatale. Le système immunitaire d’un bébé de 6 jours est encore fragile et son état peut évoluer très vite.',
        immediateNextSteps: [
          'Transportez immédiatement le bébé vers les urgences pédiatriques les plus proches.',
          'Maintenez-le peau à peau sans le sur-couvrir pendant le trajet.',
          'Ne donnez AUCUNE tisane, eau, miel ni sirop contre la fièvre avant l’avis hospitalier.',
          'Annoncez immédiatement à l’accueil : « Nouveau-né de 6 jours, fièvre 38,4 °C, refuse de téter, léthargique. »',
        ],
        timingClinicalNote:
          'Les jours 4 à 14 correspondent à la fenêtre critique de la septicémie néonatale tardive et de la déshydratation. La stabilité thermique et la vigueur de succion sont les signaux prioritaires.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '« Une tisane et une nuit de repos feront tomber la fièvre du bébé. »',
          realityExplanation:
            'Avant 6 mois, l’eau et les tisanes sont dangereuses (risque d’hyponatrémie et retard d’antibiotiques vitaux). Chez un nouveau-né de 6 jours, toute fièvre ≥ 38 °C impose une consultation d’urgence immédiate.',
        },
        sbar: {
          situation:
            '6-day-old neonate presenting with axillary/measured fever of 38.4°C, lethargy (difficult to arouse), and refusal of two consecutive feeds (~5 hours). Deterministic WHO red flags (WHO-IMCI-N1, WHO-IMCI-N3) triggered.',
          background:
            'Day 6 of life, currently at home. Family advised by relative to administer herbal tea and delay care until morning (held; instructed not to give oral remedies).',
          assessment:
            'Critical risk for possible serious bacterial infection / late-onset neonatal sepsis or meningitis. Immediate evaluation required; fever ≥38°C in neonate mandates full sepsis workup consideration.',
          recommendation:
            'Immediate pediatric ED stabilization: rapid vitals including respiratory rate and SpO2, blood glucose, full sepsis evaluation per neonatal fever protocol, and prompt empiric parenteral antibiotics without delay.',
          translatedKeyPoints: [
            'Nouveau-né de 6 jours avec fièvre à 38,4 °C, somnolence et refus de 2 tétées (WHO-IMCI-N1, N3).',
            'Risque élevé d’infection bactérienne grave (septicémie néonatale).',
            'Évaluation immédiate en urgence, glycémie et bilan infectieux complet requis.',
          ],
        },
        evidenceCitations: [
          {
            source: 'OMS · Signes de danger du nouveau-né (PCIME / IMCI)',
            section: 'Nourrissons de 0 à 59 jours',
            relevance: 'La fièvre ≥ 38 °C, la léthargie et le refus de s’alimenter imposent une référence hospitalière immédiate.',
          },
          {
            source: 'Recommandations OMS 2022 pour les soins postnatals',
            section: 'Allaitement exclusif et signes d’alerte',
            relevance: 'Recommande l’absence totale de tisanes/eau et un transfert immédiat dès le premier signe de danger.',
          },
        ],
      },
      ar: {
        urgency: 'EMERGENCY',
        headline: 'اشتباه مرتفع بعدوى خطيرة لدى المولود — توجّه لطوارئ الأطفال فوراً',
        plainExplanation:
          'أي حمى بدرجة 38°م أو أعلى عند مولود عمره أقل من 28 يوماً — خصوصاً مع رفض الرضاعة والخمول — تُعد حالة طوارئ طبية قصوى حتى يستبعد الأطباء وجود تعفن دم. مناعة المولود لا تزال غير مكتملة وقد تتدهور الحالة خلال ساعات.',
        immediateNextSteps: [
          'انقل المولود فوراً إلى أقرب قسم طوارئ أطفال في المستشفى.',
          'حافظ على دفء الطفل دون مبالغة في تغطيته بالبطانيات الثقيلة أثناء النقل.',
          'لا تعطِ الطفل أي أعشاب أو ماء أو عسل أو خافض حرارة دون توجيه الطبيب.',
          'أبلغ ممرضة الفرز فوراً: «مولود عمره 6 أيام، حرارة 38.4°م، رفض الرضاعة وخمول.»',
        ],
        timingClinicalNote:
          'تقع الأيام 4–14 ضمن ذروة خطر عدوى حديثي الولادة المتأخرة والجفاف. نشاط الرضاعة واستقرار الحرارة هما أهم مؤشرين مبكرين.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '«الأعشاب الدافئة والانتظار حتى الصباح يساعدان في خفض حرارة المولود.»',
          realityExplanation:
            'لا يُعطى المولود دون 6 أشهر أي أعشاب أو ماء لأن ذلك يهدد بتوازن الأملاح ويؤخر المضادات الحيوية المنقذة للحياة. الحمى ≥ 38°م في عمر 6 أيام تتطلب تقييماً طارئاً فورياً.',
        },
        sbar: {
          situation:
            '6-day-old neonate presenting with axillary/measured fever of 38.4°C, lethargy (difficult to arouse), and refusal of two consecutive feeds (~5 hours). Deterministic WHO red flags (WHO-IMCI-N1, WHO-IMCI-N3) triggered.',
          background:
            'Day 6 of life, currently at home. Family advised by relative to administer herbal tea and delay care until morning (held; instructed not to give oral remedies).',
          assessment:
            'Critical risk for possible serious bacterial infection / late-onset neonatal sepsis or meningitis. Immediate evaluation required; fever ≥38°C in neonate mandates full sepsis workup consideration.',
          recommendation:
            'Immediate pediatric ED stabilization: rapid vitals including respiratory rate and SpO2, blood glucose, full sepsis evaluation per neonatal fever protocol, and prompt empiric parenteral antibiotics without delay.',
          translatedKeyPoints: [
            'مولود بعمر 6 أيام بحرارة 38.4°م وخمول ورفض رضعتين متتاليتين (WHO-IMCI-N1, N3).',
            'احتمال مرتفع لعدوى بكتيرية خطيرة (تعفن دم المواليد).',
            'يلزم فحص طارئ فوري وسكر دم وفحوصات إنتان شاملة ومضادات حيوية وريدية عند الاستطباب.',
          ],
        },
        evidenceCitations: [
          {
            source: 'منظمة الصحة العالمية · علامات الخطر عند حديثي الولادة (IMCI)',
            section: 'الرضع من 0 إلى 59 يوماً',
            relevance: 'تُصنّف الحرارة ≥ 38°م مع الخمول ورفض الرضاعة كمؤشرات إحالة طارئة فورية.',
          },
          {
            source: 'توصيات منظمة الصحة العالمية 2022 لرعاية ما بعد الولادة',
            section: 'الرضاعة الطبيعية الحصرية وعلامات الخطر',
            relevance: 'تؤكد تجنب الماء والأعشاب تماماً والإحالة الفورية عند ظهور أي علامة خطر.',
          },
        ],
      },
    },
  },
  {
    id: 'preset_m_mastitis',
    patient: 'mother',
    daySinceBirth: 10,
    checkedDangerSignIds: [],
    urgency: 'URGENT',
    label: {
      en: 'Mother · Day 10 — Early Mastitis + Myth',
      fr: 'Mère · Jour 10 — Mastite débutante + Mythe',
      ar: 'الأم · اليوم 10 — التهاب الثدي المبكر + خرافة',
    },
    subtitle: {
      en: 'Warm red wedge on breast, 38.1°C, breastfeeding myth',
      fr: 'Zone chaude et rouge au sein, 38,1 °C, idée reçue',
      ar: 'احمرار وسخونة بالثدي، 38.1°م، خرافة حول الرضاعة',
    },
    symptomText: {
      en: 'My left breast has a tender, warm, wedge-shaped red area and I feel flu-like with a low fever of 38.1°C for about 12 hours. My mother-in-law told me to stop breastfeeding immediately so the baby does not catch an infection. Should I stop feeding from that breast?',
      fr: 'Mon sein gauche a une zone rouge, chaude et douloureuse avec une légère fièvre de 38,1 °C et des courbatures depuis 12 heures. On m’a conseillé d’arrêter d’allaiter immédiatement. Dois-je arrêter ?',
      ar: 'أشعر بألم واحمرار وسخونة في جانب الثدي الأيسر مع حرارة 38.1°م وإحساس يشبه الإنفلونزا منذ 12 ساعة. نصحتني حماتي بإيقاف الرضاعة فوراً حتى لا تنتقل العدوى للطفل. هل يجب أن أتوقف؟',
    },
    result: {
      en: {
        urgency: 'URGENT',
        headline: 'Consistent with early lactational mastitis — see a clinician within 24 hours & keep breastfeeding',
        plainExplanation:
          'A localized warm, red, tender wedge on one breast accompanied by body aches and a 38.1°C fever on Day 10 strongly resembles early mastitis (breast tissue inflammation or infection). You should be seen by a clinician within 24 hours for evaluation and possible breastfeeding-safe antibiotics — and go sooner if you develop shaking chills, spreading redness, nausea/vomiting, or feel faint.',
        immediateNextSteps: [
          'Continue breastfeeding frequently on both breasts (especially starting on the affected side) or express milk gently — stopping makes mastitis worse.',
          'Book a same-day or within-24-hour clinic appointment to determine whether targeted antibiotics are needed.',
          'Use gentle cool compresses after feeds for swelling, rest, drink plenty of fluids, and ask a clinician about ibuprofen/paracetamol for pain.',
          'Seek emergency care immediately if fever climbs rapidly with rigors/chills, dizziness, or inability to keep fluids down.',
        ],
        timingClinicalNote:
          'Days 4–14 are the most common window for engorgement transitioning into plugged ducts and early mastitis as milk supply regulates.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '"You must stop breastfeeding during mastitis so the baby won’t swallow infected milk."',
          realityExplanation:
            'Clinical guidelines strongly encourage continuing to breastfeed directly from the affected breast. Breastmilk contains protective antibodies that keep the baby safe, and gentle regular milk removal prevents milk stasis from worsening into a breast abscess. Stopping abruptly traps milk and increases infection risk.',
        },
        sbar: {
          situation:
            'Postpartum Day 10 lactating mother reporting a 12-hour history of tender, warm, wedge-shaped erythema on the left breast with flu-like malaise and temperature of 38.1°C.',
          background:
            'Day 10 postpartum, currently breastfeeding. Family advised immediate cessation of breastfeeding due to misconception regarding infant infection transmission. No systemic hemodynamic distress reported.',
          assessment:
            'Presentation consistent with early lactational mastitis vs. severe focal engorgement. Requires clinician evaluation within 24 hours to assess need for targeted, lactation-safe antibiotic therapy (e.g., dicloxacillin/cephalexin per local sensitivity) and rule out abscess.',
          recommendation:
            'Urgent outpatient/midwife review within 24 hours. Reassure mother to continue frequent physiologic milk removal / breastfeeding. Screen for red flags of systemic sepsis (rigors, worsening fever, hypotension) requiring emergency escalation.',
        },
        evidenceCitations: [
          {
            source: 'WHO Recommendations on Maternal and Newborn Care for a Positive Postnatal Experience (2022)',
            section: 'Rec. 42 · Breastfeeding Support & Maternal Complications',
            relevance: 'Supports ongoing breastfeeding during uncomplicated mastitis alongside prompt clinical assessment for febrile illness.',
          },
          {
            source: 'WHO Mastitis: Causes and Management Guidance',
            section: 'Milk Removal & Myth Correction',
            relevance: 'Establishes frequent effective milk removal and supportive anti-inflammatory care as first-line treatment; clarifies breastfeeding remains safe for term infants.',
          },
        ],
      },
      fr: {
        urgency: 'URGENT',
        headline: 'Tableau compatible avec une mastite débutante — consultez sous 24 h et continuez d’allaiter',
        plainExplanation:
          'Une zone rouge, chaude et douloureuse sur un sein avec courbatures et fièvre à 38,1 °C au jour 10 évoque fortement une mastite de lactation débutante. Une consultation sous 24 heures est recommandée pour évaluer le besoin d’antibiotiques compatibles avec l’allaitement.',
        immediateNextSteps: [
          'Continuez d’allaiter fréquemment des deux côtés (ou exprimez doucement le lait) : arrêter aggrave la mastite.',
          'Prenez rendez-vous sous 24 heures avec un médecin ou une sage-femme.',
          'Appliquez des compresses fraîches après les tétées, reposez-vous et hydratez-vous bien.',
          'Consultez en urgence si des frissons intenses, vomissements ou malaise apparaissent.',
        ],
        timingClinicalNote:
          'Les jours 4 à 14 correspondent au pic d’engorgement et de mastite pendant la mise en place de la lactation.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '« Il faut arrêter immédiatement d’allaiter pour ne pas contaminer le bébé. »',
          realityExplanation:
            'Les recommandations OMS encouragent au contraire la poursuite de l’allaitement. Le lait maternel contient des anticorps protecteurs, et drainer doucement le sein évite l’abcès mammaire. L’arrêt brutal aggrave l’inflammation.',
        },
        sbar: {
          situation:
            'Postpartum Day 10 lactating mother reporting a 12-hour history of tender, warm, wedge-shaped erythema on the left breast with flu-like malaise and temperature of 38.1°C.',
          background:
            'Day 10 postpartum, currently breastfeeding. Family advised immediate cessation of breastfeeding due to misconception regarding infant infection transmission. No systemic hemodynamic distress reported.',
          assessment:
            'Presentation consistent with early lactational mastitis vs. severe focal engorgement. Requires clinician evaluation within 24 hours to assess need for targeted, lactation-safe antibiotic therapy (e.g., dicloxacillin/cephalexin per local sensitivity) and rule out abscess.',
          recommendation:
            'Urgent outpatient/midwife review within 24 hours. Reassure mother to continue frequent physiologic milk removal / breastfeeding. Screen for red flags of systemic sepsis (rigors, worsening fever, hypotension) requiring emergency escalation.',
          translatedKeyPoints: [
            'Mère à J10 avec rougeur chaude du sein gauche et fièvre 38,1 °C depuis 12 h.',
            'Évolution compatible avec une mastite débutante ; avis médical sous 24 h.',
            'Poursuivre l’allaitement fréquent pour éviter la stase lactée et le risque d’abcès.',
          ],
        },
        evidenceCitations: [
          {
            source: 'Recommandations OMS 2022 pour les soins postnatals',
            section: 'Rec. 42 · Soutien à l’allaitement',
            relevance: 'Recommande de poursuivre l’allaitement tout en évaluant rapidement la fièvre maternelle.',
          },
          {
            source: 'Guide OMS · Mastite : causes et prise en charge',
            section: 'Drainage du lait et sécurité infantile',
            relevance: 'Confirme que l’allaitement reste sûr pour le nourrisson et constitue le pilier du traitement.',
          },
        ],
      },
      ar: {
        urgency: 'URGENT',
        headline: 'أعراض متوافقة مع التهاب الثدي المبكر — راجعي الطبيب خلال 24 ساعة واستمري بالرضاعة',
        plainExplanation:
          'وجود منطقة حمراء ودافئة ومؤلمة على أحد الثديين مع إرهاق يشبه الإنفلونزا وحرارة 38.1°م في اليوم العاشر يشير غالباً إلى التهاب الثدي المبكر. يُنصح بمراجعة الطبيب خلال 24 ساعة لتقييم الحاجة لمضاد حيوي آمن مع الرضاعة، والتوجه للطوارئ إذا ظهرت قشعريرة شديدة أو دوار.',
        immediateNextSteps: [
          'استمري بالرضاعة الطبيعية بانتظام من كلا الثديين (ابدئي بالمصاب) أو اعصري الحليب بلطف — إيقاف الرضاعة يزيد الالتهاب سوءاً.',
          'احجزي موعداً طبياً اليوم أو خلال 24 ساعة لتقييم الحالة.',
          'ضعي كمادات باردة لطيفة بعد الرضاعة لتقليل التورم، وارتاحي وأكثري من السوائل.',
          'توجّهي للطوارئ فوراً في حال ارتفاع الحرارة مع قشعريرة أو تقيؤ أو دوخة.',
        ],
        timingClinicalNote:
          'تُعد الأيام 4–14 أكثر الفترات شيوعاً لاحتقان الثدي وتحوّل انسداد القنوات إلى التهاب مبكر مع تنظيم إدرار الحليب.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '«يجب التوقف عن الرضاعة الطبيعية فوراً أثناء التهاب الثدي حتى لا يُصاب المولود بالعدوى.»',
          realityExplanation:
            'تؤكد الإرشادات الطبية أهمية الاستمرار بالرضاعة من الثدي المصاب. يحتوي الحليب على أجسام مضادة تحمي الطفل، وتفريغ الثدي بلطف يمنع احتقان الحليب وتكوّن الخراج. التوقف المفاجئ يزيد خطر المضاعفات.',
        },
        sbar: {
          situation:
            'Postpartum Day 10 lactating mother reporting a 12-hour history of tender, warm, wedge-shaped erythema on the left breast with flu-like malaise and temperature of 38.1°C.',
          background:
            'Day 10 postpartum, currently breastfeeding. Family advised immediate cessation of breastfeeding due to misconception regarding infant infection transmission. No systemic hemodynamic distress reported.',
          assessment:
            'Presentation consistent with early lactational mastitis vs. severe focal engorgement. Requires clinician evaluation within 24 hours to assess need for targeted, lactation-safe antibiotic therapy (e.g., dicloxacillin/cephalexin per local sensitivity) and rule out abscess.',
          recommendation:
            'Urgent outpatient/midwife review within 24 hours. Reassure mother to continue frequent physiologic milk removal / breastfeeding. Screen for red flags of systemic sepsis (rigors, worsening fever, hypotension) requiring emergency escalation.',
          translatedKeyPoints: [
            'أم في اليوم العاشر باحمرار دافئ ومؤلم بالثدي الأيسر وحرارة 38.1°م منذ 12 ساعة.',
            'متوافق مع التهاب الثدي المبكر؛ تحتاج تقييماً طبياً خلال 24 ساعة.',
            'يجب الاستمرار بالرضاعة الطبيعية لمنع ركود الحليب وتكوّن الخراج.',
          ],
        },
        evidenceCitations: [
          {
            source: 'توصيات منظمة الصحة العالمية 2022 لرعاية ما بعد الولادة',
            section: 'دعم الرضاعة الطبيعية والمضاعفات الأمومية',
            relevance: 'توصي بالاستمرار في الرضاعة مع التقييم السريري السريع لأي حمى بعد الولادة.',
          },
          {
            source: 'دليل منظمة الصحة العالمية حول التهاب الثدي',
            section: 'تفريغ الحليب وتصحيح المفاهيم الخاطئة',
            relevance: 'يؤكد أن الرضاعة آمنة للمولود السليم وتُعد خط العلاج الأول لمنع تفاقم الالتهاب.',
          },
        ],
      },
    },
  },
  {
    id: 'preset_m_mentalhealth',
    patient: 'mother',
    daySinceBirth: 18,
    checkedDangerSignIds: [],
    urgency: 'URGENT',
    label: {
      en: 'Mother · Day 18 — Emotional Recovery Check',
      fr: 'Mère · Jour 18 — Bilan émotionnel post-partum',
      ar: 'الأم · اليوم 18 — فحص التعافي النفسي',
    },
    subtitle: {
      en: 'Persistent sadness, insomnia when baby sleeps, overwhelmed',
      fr: 'Tristesse persistante, insomnie même si bébé dort',
      ar: 'حزن مستمر، أرق حتى أثناء نوم الطفل، إرهاق نفسي',
    },
    symptomText: {
      en: 'For the past week I have felt deeply sad and overwhelmed almost every day. Even when my baby sleeps peacefully, my mind races and I cannot sleep at all. People say postpartum sadness is just hormones and I should just be grateful. No thoughts of harming myself or baby.',
      fr: 'Depuis une semaine je me sens profondément triste et dépassée presque chaque jour. Même quand mon bébé dort, je n’arrive pas à dormir. On me dit que ce sont juste les hormones. Aucune pensée de me faire du mal.',
      ar: 'منذ أسبوع أشعر بحزن عميق وإرهاق نفسي كل يوم تقريباً. حتى عندما ينام طفلي بهدوء لا أستطيع النوم أبداً. يقول الناس إنها مجرد هرمونات وعليّ أن أكون ممتنة فقط. لا توجد أفكار بإيذاء نفسي أو طفلي.',
    },
    result: {
      en: {
        urgency: 'URGENT',
        headline: 'Signs beyond typical "baby blues" — connect with a clinician within 24–48h for support',
        plainExplanation:
          'Persistent sadness lasting beyond two weeks after birth — especially paired with being unable to sleep even when the baby rests — goes beyond temporary "baby blues" and warrants compassionate screening for postpartum depression or anxiety. This is a very common, treatable medical condition, not a personal failing.',
        immediateNextSteps: [
          'Reach out within 24 hours to your midwife, OB/GYN, or primary care clinician and request a postpartum mental health screening (such as EPDS).',
          'Arrange at least one 4-hour uninterrupted sleep block tonight with help from a partner, relative, or trusted friend.',
          'Remember: if thoughts of harming yourself or your baby ever emerge, or if you experience severe confusion/hallucinations, seek emergency care immediately.',
          'Also ask the clinician to rule out physical contributors such as postpartum thyroid changes or iron-deficiency anemia.',
        ],
        timingClinicalNote:
          'Days 15–42 mark the phase where short-term "baby blues" (which usually resolve by Day 10–14) should have faded. Persistent symptoms at Day 18 signal the need for active clinical support.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '"Feeling overwhelmed and sad weeks after birth just means you aren’t grateful enough."',
          realityExplanation:
            'Postpartum depression and anxiety are real neurobiological and sleep-deprivation conditions affecting roughly 1 in 7 to 1 in 5 mothers worldwide. Gratitude does not cure hormonal, iron, thyroid, or inflammatory shifts — supportive therapy, protected sleep, and safe medication when needed lead to full recovery.',
        },
        sbar: {
          situation:
            'Postpartum Day 18 mother reporting 7+ days of persistent low mood, feeling overwhelmed, and severe insomnia (unable to sleep when infant sleeps). Denies thoughts of self-harm or harm to infant (WHO-PNC-M6 negative).',
          background:
            'Day 18 postpartum, currently at home. Social circle minimizing symptoms as "normal hormones." Symptoms persist beyond the typical 10–14 day baby blues window.',
          assessment:
            'High suspicion for postpartum depression and/or postpartum anxiety disorder. Needs formal screening (e.g., EPDS/PHQ-9) and evaluation for reversible medical contributors (anemia, thyroiditis). Urgent supportive intervention warranted.',
          recommendation:
            'Arrange clinician/mental health review within 24 hours for validated mood screening, lab check (CBC/ferritin, TSH) if indicated, sleep-protection plan, and explicit safety netting (immediate emergency care if suicidal ideation or psychosis develops).',
        },
        evidenceCitations: [
          {
            source: 'WHO Recommendations on Maternal and Newborn Care for a Positive Postnatal Experience (2022)',
            section: 'Rec. 18–19 · Screening for Postpartum Depression and Anxiety',
            relevance: 'Recommends formal psychosocial screening using validated tools and prompt referral pathways for mothers experiencing persistent mood or sleep disruption.',
          },
          {
            source: 'WHO Guide for Integration of Perinatal Mental Health in Maternal and Child Health Services (2022)',
            section: 'Differentiating Baby Blues vs. Postpartum Depression',
            relevance: 'Clarifies that sadness and insomnia persisting beyond 14 days require active clinical care rather than reassurance alone.',
          },
        ],
      },
      fr: {
        urgency: 'URGENT',
        headline: 'Symptômes allant au-delà du simple « baby blues » — soutien médical sous 24 h',
        plainExplanation:
          'Une tristesse persistante au-delà de 14 jours après l’accouchement — surtout avec une insomnie même quand bébé dort — dépasse le « baby blues » passager et mérite un dépistage bienveillant de la dépression ou de l’anxiété post-partum. C’est une condition médicale fréquente et parfaitement traitable.',
        immediateNextSteps: [
          'Contactez sous 24 h votre sage-femme, gynécologue ou médecin traitant pour un dépistage post-partum (type échelle EPDS).',
          'Organisez dès ce soir une plage de 4 heures de sommeil continu avec l’aide d’un proche de confiance.',
          'Si des pensées d’auto-agression ou une confusion soudaine apparaissent, consultez les urgences sans délai.',
          'Demandez aussi un contrôle biologique simple (fer/anémie, thyroïde).',
        ],
        timingClinicalNote:
          'Entre les jours 15 et 42, le « baby blues » habituel (jours 3 à 10) devrait être résolu. La persistance à J18 indique un besoin de soutien actif.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '« Se sentir triste après la naissance veut dire qu’on manque de gratitude. »',
          realityExplanation:
            'La dépression et l’anxiété post-partum sont des troubles neurobiologiques réels touchant près d’une mère sur cinq dans le monde. Un accompagnement médical, du sommeil protégé et un traitement adapté permettent une guérison complète.',
        },
        sbar: {
          situation:
            'Postpartum Day 18 mother reporting 7+ days of persistent low mood, feeling overwhelmed, and severe insomnia (unable to sleep when infant sleeps). Denies thoughts of self-harm or harm to infant (WHO-PNC-M6 negative).',
          background:
            'Day 18 postpartum, currently at home. Social circle minimizing symptoms as "normal hormones." Symptoms persist beyond the typical 10–14 day baby blues window.',
          assessment:
            'High suspicion for postpartum depression and/or postpartum anxiety disorder. Needs formal screening (e.g., EPDS/PHQ-9) and evaluation for reversible medical contributors (anemia, thyroiditis). Urgent supportive intervention warranted.',
          recommendation:
            'Arrange clinician/mental health review within 24 hours for validated mood screening, lab check (CBC/ferritin, TSH) if indicated, sleep-protection plan, and explicit safety netting (immediate emergency care if suicidal ideation or psychosis develops).',
          translatedKeyPoints: [
            'Mère à J18 avec tristesse persistante > 7 jours et insomnie sévère malgré le sommeil du bébé.',
            'Pas d’idées d’auto-agression rapportées, mais dépassement de la fenêtre du baby blues.',
            'Dépistage EPDS recommandé sous 24 h, contrôle fer/thyroïde et protection du sommeil.',
          ],
        },
        evidenceCitations: [
          {
            source: 'Recommandations OMS 2022 pour les soins postnatals',
            section: 'Rec. 18–19 · Dépistage de la dépression post-partum',
            relevance: 'Recommande un dépistage structuré et un parcours de soutien rapide dès la persistance des symptômes.',
          },
          {
            source: 'OMS · Intégration de la santé mentale périnatale (2022)',
            section: 'Distinguer baby blues et dépression post-partum',
            relevance: 'Précise que les symptômes persistant au-delà de 14 jours nécessitent une prise en charge active.',
          },
        ],
      },
      ar: {
        urgency: 'URGENT',
        headline: 'أعراض تتجاوز «كآبة الولادة» المؤقتة — يُنصح بدعم طبي خلال 24 ساعة',
        plainExplanation:
          'استمرار الحزن العميق لما بعد اليوم 14 — وخصوصاً مع الأرق وعدم القدرة على النوم حتى عندما ينام الطفل — يتجاوز كآبة ما بعد الولادة العابرة، ويستدعي فحصاً رحيماً لاكتئاب أو قلق ما بعد الولادة. هذه حالة طبية شائعة وقابلة للعلاج تماماً.',
        immediateNextSteps: [
          'تواصلي خلال 24 ساعة مع القابلة أو الطبيب لإجراء تقييم للصحة النفسية بعد الولادة (مثل مقياس EPDS).',
          'رتّبي الليلة فترة نوم متواصلة لا تقل عن 4 ساعات بمساعدة الزوج أو أحد الأقارب.',
          'إذا ظهرت أي أفكار بإيذاء النفس أو الطفل أو ارتباك شديد، اطلبي الرعاية الطارئة فوراً.',
          'اطلبي من الطبيب أيضاً استبعاد الأسباب الجسدية مثل نقص الحديد أو اضطراب الغدة الدرقية.',
        ],
        timingClinicalNote:
          'في الفترة بين اليوم 15 و42 يفترض أن تكون «كآبة الولادة» البسيطة قد زالت. استمرار الأعراض في اليوم 18 يستدعي دعماً طبياً فعالاً.',
        mythVsReality: {
          hasMyth: true,
          mythTitle: '«الحزن والإرهاق بعد أسابيع من الولادة يعنيان عدم الامتنان للنعمة.»',
          realityExplanation:
            'اكتئاب وقلق ما بعد الولادة حالة طبية حقيقية تؤثر على نحو 1 من كل 5 إلى 7 أمهات عالمياً. الامتنان وحده لا يعالج اضطرابات النوم والهرمونات والحديد، بينما يؤدي الدعم العلاجي وحماية النوم إلى التعافي الكامل.',
        },
        sbar: {
          situation:
            'Postpartum Day 18 mother reporting 7+ days of persistent low mood, feeling overwhelmed, and severe insomnia (unable to sleep when infant sleeps). Denies thoughts of self-harm or harm to infant (WHO-PNC-M6 negative).',
          background:
            'Day 18 postpartum, currently at home. Social circle minimizing symptoms as "normal hormones." Symptoms persist beyond the typical 10–14 day baby blues window.',
          assessment:
            'High suspicion for postpartum depression and/or postpartum anxiety disorder. Needs formal screening (e.g., EPDS/PHQ-9) and evaluation for reversible medical contributors (anemia, thyroiditis). Urgent supportive intervention warranted.',
          recommendation:
            'Arrange clinician/mental health review within 24 hours for validated mood screening, lab check (CBC/ferritin, TSH) if indicated, sleep-protection plan, and explicit safety netting (immediate emergency care if suicidal ideation or psychosis develops).',
          translatedKeyPoints: [
            'أم في اليوم 18 تعاني من حزن مستمر لأكثر من أسبوع وأرق شديد رغم نوم الطفل.',
            'تنفي وجود أفكار لإيذاء النفس أو المولود، لكن الأعراض تتجاوز فترة الكآبة المؤقتة.',
            'يُنصح بتقييم طبي خلال 24 ساعة مع فحص فقر الدم والغدة الدرقية وخطة لدعم النوم.',
          ],
        },
        evidenceCitations: [
          {
            source: 'توصيات منظمة الصحة العالمية 2022 لرعاية ما بعد الولادة',
            section: 'تقييم الاكتئاب والقلق بعد الولادة',
            relevance: 'توصي بالفحص المنظم وتوفير مسارات دعم سريعة للأمهات عند استمرار الأعراض.',
          },
          {
            source: 'دليل منظمة الصحة العالمية للصحة النفسية في الفترة المحيطة بالولادة (2022)',
            section: 'التمييز بين كآبة الولادة والاكتئاب',
            relevance: 'يوضح أن الأعراض التي تستمر بعد 14 يوماً تتطلب رعاية طبية وليست مجرد طمأنة.',
          },
        ],
      },
    },
  },
];
