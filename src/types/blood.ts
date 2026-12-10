export const BLOOD_GROUPS = [
  'A+',
  'B+',
  'AB+',
  'O+',
  'A-',
  'B-',
  'AB-',
  'O-',
] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export type DonorGender = 'boy_man' | 'girl_woman' | 'other';

export type LastDonatedChoice = 'NO' | 'YES';

export interface DonorProfile {
  id: string;
  name: string;
  age: number;
  gender: DonorGender;
  weightKg: number;
  bloodGroup: BloodGroup;
  address: string;
  city: string;
  lastDonated: LastDonatedChoice;
  donatedWithinCooldown?: boolean;
  email: string;
  phoneNumber?: string;
  isDemoAccount?: boolean;
  createdAt: string;
  pledgedRequestIds: string[];
}

export type UrgencyLevel = 'Critical' | 'Urgent' | 'Standard';

export interface BloodRequestItem {
  id: string;
  bloodGroup: BloodGroup;
  unitsNeeded: number;
  urgency: UrgencyLevel;
  patientLabel: string;
  hospitalName: string;
  location: string;
  city: string;
  districtTag: string;
  department: string;
  perspectiveTag: string;
  neededBy: string;
  notes: string;
  isSample: true;
}

export interface EmergencyGroupStat {
  bloodGroup: BloodGroup;
  urgency: UrgencyLevel;
  unitsRequested: number;
  activeLocations: string[];
  note: string;
  isSample: true;
}

export interface EligibilityFault {
  category: 'age' | 'weight' | 'health' | 'required';
  field: string;
  title: string;
  message: string;
}

export interface RegistrationDraft {
  name: string;
  age: string;
  gender: DonorGender | '';
  weightKg: string;
  bloodGroup: BloodGroup | '';
  address: string;
  city: string;
  lastDonated: LastDonatedChoice | '';
  donatedWithinCooldown: boolean;
  feelingWellToday: boolean;
  noAlcohol24h: boolean;
  noTemporaryDeferrals: boolean;
  noPermanentDeferrals: boolean;
  email: string;
  phoneNumber: string;
  passcode: string;
}
