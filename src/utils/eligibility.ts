import { DonorGender, EligibilityFault, RegistrationDraft } from '../types/blood';

export interface EligibilityEvaluation {
  isEligible: boolean;
  faults: EligibilityFault[];
  advisories: string[];
}

export function getCooldownDays(gender: DonorGender | ''): number {
  return gender === 'girl_woman' ? 120 : 90;
}

export function formatGenderLabel(gender: DonorGender): string {
  switch (gender) {
    case 'boy_man':
      return 'Boy / Man';
    case 'girl_woman':
      return 'Girl / Woman';
    default:
      return 'Other / Prefer not to say';
  }
}

export function evaluateRegistration(draft: RegistrationDraft): EligibilityEvaluation {
  const faults: EligibilityFault[] = [];
  const advisories: string[] = [];

  if (!draft.name.trim()) {
    faults.push({
      category: 'required',
      field: 'name',
      title: 'Required Field: Name',
      message: 'Please enter your full name so the demo donor card can identify you.',
    });
  }

  const phoneDigits = draft.phoneNumber.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    faults.push({
      category: 'required',
      field: 'phoneNumber',
      title: 'Phone Number Requirement',
      message: 'Please enter a valid phone number with 7 to 15 digits.',
    });
  }

  if (!draft.gender) {
    faults.push({
      category: 'required',
      field: 'gender',
      title: 'Required Field: Gender',
      message:
        'Please select gender (used to display accurate 90-day / 120-day donation gap guidance).',
    });
  }

  if (!draft.bloodGroup) {
    faults.push({
      category: 'required',
      field: 'bloodGroup',
      title: 'Required Field: Blood Group',
      message: 'Please choose your blood group from the dropdown (A+, B+, AB+, O+, A-, B-, AB-, O-).',
    });
  }

  if (!draft.address.trim()) {
    faults.push({
      category: 'required',
      field: 'address',
      title: 'Required Field: Address',
      message: 'Please enter your street or neighbourhood address.',
    });
  }

  if (!draft.city.trim()) {
    faults.push({
      category: 'required',
      field: 'city',
      title: 'Required Field: City',
      message: 'Please enter your city so nearby sample hospital requests can be highlighted.',
    });
  }

  // Age validation & fault statement (18 to 65 years)
  const ageNum = Number(draft.age);
  if (!draft.age.trim() || Number.isNaN(ageNum)) {
    faults.push({
      category: 'age',
      field: 'age',
      title: 'Age Requirement Missing',
      message: 'Please enter your age in years. Basic requirement: Age 18 to 65 years.',
    });
  } else if (ageNum < 18) {
    faults.push({
      category: 'age',
      field: 'age',
      title: 'Age Fault (Under 18)',
      message:
        'Eligibility fault: Age must be 18 to 65 years. You cannot register as a blood donor before turning 18.',
    });
  } else if (ageNum > 65) {
    faults.push({
      category: 'age',
      field: 'age',
      title: 'Age Fault (Over 65)',
      message:
        'Eligibility fault: Standard donor age limit is 18 to 65 years. Please consult a hospital blood bank physician directly.',
    });
  }

  // Weight validation & fault statement (at least 45 kg)
  const weightNum = Number(draft.weightKg);
  if (!draft.weightKg.trim() || Number.isNaN(weightNum)) {
    faults.push({
      category: 'weight',
      field: 'weightKg',
      title: 'Weight Requirement Missing',
      message: 'Please enter your body weight in kg. Minimum weight: at least 45 kg.',
    });
  } else if (weightNum < 45) {
    faults.push({
      category: 'weight',
      field: 'weightKg',
      title: 'Health & Weight Fault (Below 45 kg)',
      message:
        'Eligibility fault: Minimum weight is at least 45 kg (some centres ask for 50 kg). Please focus on nutrition and wait until you meet the minimum weight.',
    });
  } else if (weightNum < 50) {
    advisories.push(
      'Note: Your weight is between 45 kg and 50 kg. Minimum weight is 45 kg, though some centres ask for 50 kg — hospital staff will confirm on-site.'
    );
  }

  // Health & required eligibility fault statements from Blood.txt
  if (!draft.feelingWellToday) {
    faults.push({
      category: 'health',
      field: 'feelingWellToday',
      title: 'Health Fault: Must Feel Well Today',
      message:
        'Health fault: On the day of donation you should feel well, with no fever, cold or infection. Wait until any course of antibiotics is finished and you have recovered.',
    });
  }

  if (!draft.noAlcohol24h) {
    faults.push({
      category: 'health',
      field: 'noAlcohol24h',
      title: 'Health Fault: Alcohol in Last 24 Hours',
      message:
        'Temporary deferral fault: Alcohol in the last 24 hours is a temporary deferral. You can donate once 24 hours have passed and you are well hydrated.',
    });
  }

  if (!draft.noTemporaryDeferrals) {
    faults.push({
      category: 'health',
      field: 'noTemporaryDeferrals',
      title: 'Temporary Deferral Active',
      message:
        'Temporary deferral fault: Pregnancy, breastfeeding or the first year after delivery, recent tattoo/piercing/acupuncture (usually 6 to 12 months), recent major surgery/dental work, or recent vaccination/malaria waiting periods defer donation temporarily. You can donate later once cleared.',
    });
  }

  if (!draft.noPermanentDeferrals) {
    faults.push({
      category: 'health',
      field: 'noPermanentDeferrals',
      title: 'Permanent Deferral Confirmation Required',
      message:
        'Permanent deferral fault: Conditions such as HIV, hepatitis B or C, serious heart/kidney/liver/blood disorders, or certain cancer/long-term treatment histories usually result in permanent deferral. Rules differ, so ask the blood bank.',
    });
  }

  if (draft.lastDonated === 'YES' && draft.donatedWithinCooldown) {
    const gapText =
      draft.gender === 'girl_woman'
        ? 'about 4 months (120 days) for women'
        : 'about 3 months (90 days) for men';
    faults.push({
      category: 'health',
      field: 'donatedWithinCooldown',
      title: 'Donation Gap Fault (Cooldown Period Active)',
      message: `Required gap fault: Wait ${gapText} between donations. Some centres use 3 months for both, so check locally before booking.`,
    });
  }

  if (draft.gender === 'girl_woman') {
    advisories.push(
      'Guidance for girls / women: Eat iron-rich food (leafy greens, dates, lentils, jaggery) in the weeks before donating, and ensure hemoglobin is at least 12.5 g/dL.'
    );
  }

  advisories.push(
    'On-site screening reminder: Hemoglobin (at least 12.5 g/dL), normal temperature, pulse (50–100), and blood pressure (100–180 systolic / 50–100 diastolic) are verified by hospital staff before donation.'
  );

  return {
    isEligible: faults.length === 0,
    faults,
    advisories,
  };
}
