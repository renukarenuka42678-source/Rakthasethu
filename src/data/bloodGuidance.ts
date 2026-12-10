export interface GuidanceSection {
  id: string;
  title: string;
  subtitle?: string;
  items: string[];
}

export interface GenderComparisonRow {
  criteria: string;
  boysMen: string;
  girlsWomen: string;
}

export const HERO_EXACT_COPY = {
  introBadge: '[ WELCOME TO RAKTHASETHU ]',
  brandLine: 'RakthaSetu · The blood bridge',
  tagline: 'Every drop is a bridge to someone’s tomorrow.',
  summary:
    'RAKTHASETHU connects willing donors with hospitals that need blood right now. Check compatibility, find urgent requests, and register in under a minute.',
} as const;

export const MEDICAL_SCREENING_NOTICE =
  'Important medical notice: Information on Rakthasethu is educational only. Hospital and blood bank medical staff make the final donation screening decision on-site after checking your vitals, hemoglobin, and medical history.';

export const RULES_AND_INFO_SECTIONS: GuidanceSection[] = [
  {
    id: 'basic-requirements',
    title: 'Basic requirements',
    items: [
      'Weight: at least 45 kg.',
      'Age: 18 to 65 years.',
      
      'Hemoglobin: at least 12.5 g/dL (checked with a quick finger-prick test).',
      'Vitals: normal temperature, pulse about 50 to 100, and blood pressure roughly 100 to 180 systolic and 50 to 100 diastolic.',
      'Health on the day: you should feel well, with no fever, cold or infection.',
    ],
  },
  {
    id: 'gap-between-donations',
    title: 'Gap between donations',
    items: [
      'About 3 months (90 days) for men and 4 months for women. Some centres use 3 months for both, so check locally.',
    ],
  },
  {
    id: 'temporary-deferrals',
    title: 'Temporary deferrals (you can donate later)',
    items: [
      'Pregnancy, and breastfeeding or the first year after delivery.',
      'Recent illness, fever or antibiotics (wait until the course is finished and you have recovered).',
      'Recent tattoo, piercing or acupuncture: usually 6 to 12 months.',
      'Recent surgery or major dental work: usually 6 to 12 months for major surgery, less for minor procedures.',
      'Recent vaccination, or malaria: waiting periods vary.',
      'Alcohol in the last 24 hours.',
    ],
  },
  {
    id: 'permanent-deferrals',
    title: 'Permanent deferrals (usually)',
    items: [
      'HIV, hepatitis B or C, and certain serious heart, kidney, liver or blood disorders.',
      'Cancer history, or certain conditions needing long-term treatment. Rules differ, so ask the blood bank.',
    ],
  },
  {
    id: 'before-you-donate',
    title: 'Before you donate',
    items: [
      'Eat a proper meal, drink plenty of water, and sleep well the night before.',
      'Carry a photo ID, and tell the staff about any medicines you take.',
    ],
  },
];

export const BOYS_GIRLS_COMPARISON: GenderComparisonRow[] = [
  {
    criteria: 'Age',
    boysMen: '18 to 65 years',
    girlsWomen: '18 to 65 years',
  },
  {
    criteria: 'Minimum weight',
    boysMen: '45 kg (some centres ask for 50 kg)',
    girlsWomen: '45 kg (some centres ask for 50 kg)',
  },
  {
    criteria: 'Hemoglobin',
    boysMen: 'At least 12.5 g/dL',
    girlsWomen: 'At least 12.5 g/dL',
  },
  {
    criteria: 'Gap between donations',
    boysMen: 'About 3 months (90 days)',
    girlsWomen: 'About 4 months (120 days)',
  },
  {
    criteria: 'Donations per year',
    boysMen: 'Up to 4',
    girlsWomen: 'Up to 3',
  },
  {
    criteria: 'Pregnancy',
    boysMen: 'Not applicable',
    girlsWomen: 'Cannot donate while pregnant',
  },
  {
    criteria: 'After delivery or miscarriage',
    boysMen: 'Not applicable',
    girlsWomen: 'Usually deferred for 6 to 12 months',
  },
  {
    criteria: 'Breastfeeding',
    boysMen: 'Not applicable',
    girlsWomen: 'Usually deferred until the baby is about 1 year old',
  },
  {
    criteria: 'Periods',
    boysMen: 'Not applicable',
    girlsWomen:
      'Allowed if you feel well and hemoglobin is adequate; many centres advise waiting if you have heavy bleeding or weakness',
  },
  {
    criteria: 'Low-iron risk',
    boysMen: 'Lower',
    girlsWomen: 'Higher, so hemoglobin is the most common reason for deferral',
  },
];

export const SAME_FOR_EVERYONE: string[] = [
  'Feeling well on the day, with no fever or infection.',
  'Normal pulse and blood pressure.',
  'Waiting after a tattoo, piercing, major surgery or certain vaccines.',
  'No alcohol in the last 24 hours.',
  'Permanent deferrals for conditions like HIV or hepatitis B and C.',
];

export const TIPS_FOR_GIRLS: string[] = [
  'Eat iron-rich food (leafy greens, dates, lentils, jaggery) in the weeks before donating.',
  'Have a proper meal and drink plenty of water on the day.',
  'If your hemoglobin is borderline, a doctor may advise iron supplements and a retest.',
];

export const GLOBAL_HEMOGLOBIN_NOTE =
  'Some countries set a lower hemoglobin limit for women (about 12.0 to 12.5 g/dL) than for men (about 13.0 g/dL). The 12.5 g/dL figure above is the common Indian standard.';

export interface SocietalPerspective {
  id: string;
  title: string;
  challenge: string;
  bridgeAction: string;
  accent: 'blood' | 'coral' | 'aqua' | 'violet';
}

export const SOCIETAL_PERSPECTIVES: SocietalPerspective[] = [
  {
    id: 'golden-hour',
    title: 'Golden-Hour Trauma & Emergency Delays',
    challenge:
      'Road accidents and emergency surgeries often lose critical minutes when families call fragmented contact lists searching for rare Rh-negative units.',
    bridgeAction:
      'Rakthasethu surfaces verified compatible donor groups and hospital locations clearly so communities can coordinate faster alongside official blood banks.',
    accent: 'blood',
  },
  {
    id: 'women-iron-equity',
    title: 'Women’s Health, Iron Equity & Maternal Care',
    challenge:
      'Many women wish to donate yet face low-iron deferrals or misinformation around periods, while maternal care wards frequently face urgent shortages.',
    bridgeAction:
      'Clear, respectful guidance on hemoglobin, the 120-day recovery window, and iron-rich nutrition empowers safe participation without stigma.',
    accent: 'coral',
  },
  {
    id: 'rural-urban-bridge',
    title: 'District & Rural-to-Metro Hospital Isolation',
    challenge:
      'Regional health centres and peripheral clinics struggle to reach willing donors in nearby towns when specialized components are depleted.',
    bridgeAction:
      'Location-indexed sample request boards connect city, town, and district hospitals into one visible, accessible bridge.',
    accent: 'aqua',
  },
  {
    id: 'chronic-thalassemia',
    title: 'Chronic Transfusion & Thalassemia Support',
    challenge:
      'Patients living with thalassemia, sickle cell conditions, or oncology treatments depend on predictable, recurring blood availability year-round.',
    bridgeAction:
      'Safe 90-day and 120-day donor spacing reminders encourage steady, healthy repeat donation rather than panic-only drives.',
    accent: 'violet',
  },
];
