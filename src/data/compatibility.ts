import { BloodGroup } from '../types/blood';

export interface BloodGroupProfile {
  group: BloodGroup;
  antigens: string;
  antibodies: string;
  canDonateRedCellsTo: BloodGroup[];
  canReceiveRedCellsFrom: BloodGroup[];
  canDonatePlasmaTo: BloodGroup[];
  canReceivePlasmaFrom: BloodGroup[];
  badgeNote: string;
}

export const COMPATIBILITY_MAP: Record<BloodGroup, BloodGroupProfile> = {
  'O-': {
    group: 'O-',
    antigens: 'No A, B, or Rh(D) antigens on red cells',
    antibodies: 'Anti-A, Anti-B',
    canDonateRedCellsTo: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    canReceiveRedCellsFrom: ['O-'],
    canDonatePlasmaTo: ['O-', 'O+'],
    canReceivePlasmaFrom: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    badgeNote: 'Universal Red Cell Donor',
  },
  'O+': {
    group: 'O+',
    antigens: 'Rh(D) antigen only',
    antibodies: 'Anti-A, Anti-B',
    canDonateRedCellsTo: ['O+', 'A+', 'B+', 'AB+'],
    canReceiveRedCellsFrom: ['O-', 'O+'],
    canDonatePlasmaTo: ['O-', 'O+'],
    canReceivePlasmaFrom: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    badgeNote: 'Most Requested Positive Group',
  },
  'A-': {
    group: 'A-',
    antigens: 'A antigen, no Rh(D)',
    antibodies: 'Anti-B',
    canDonateRedCellsTo: ['A-', 'A+', 'AB-', 'AB+'],
    canReceiveRedCellsFrom: ['O-', 'A-'],
    canDonatePlasmaTo: ['A-', 'A+', 'O-', 'O+'],
    canReceivePlasmaFrom: ['A-', 'A+', 'AB-', 'AB+'],
    badgeNote: 'Rare Negative Bridge',
  },
  'A+': {
    group: 'A+',
    antigens: 'A and Rh(D) antigens',
    antibodies: 'Anti-B',
    canDonateRedCellsTo: ['A+', 'AB+'],
    canReceiveRedCellsFrom: ['O-', 'O+', 'A-', 'A+'],
    canDonatePlasmaTo: ['A-', 'A+', 'O-', 'O+'],
    canReceivePlasmaFrom: ['A-', 'A+', 'AB-', 'AB+'],
    badgeNote: 'High-Volume Clinical Match',
  },
  'B-': {
    group: 'B-',
    antigens: 'B antigen, no Rh(D)',
    antibodies: 'Anti-A',
    canDonateRedCellsTo: ['B-', 'B+', 'AB-', 'AB+'],
    canReceiveRedCellsFrom: ['O-', 'B-'],
    canDonatePlasmaTo: ['B-', 'B+', 'O-', 'O+'],
    canReceivePlasmaFrom: ['B-', 'B+', 'AB-', 'AB+'],
    badgeNote: 'Critical Rare Negative',
  },
  'B+': {
    group: 'B+',
    antigens: 'B and Rh(D) antigens',
    antibodies: 'Anti-A',
    canDonateRedCellsTo: ['B+', 'AB+'],
    canReceiveRedCellsFrom: ['O-', 'O+', 'B-', 'B+'],
    canDonatePlasmaTo: ['B-', 'B+', 'O-', 'O+'],
    canReceivePlasmaFrom: ['B-', 'B+', 'AB-', 'AB+'],
    badgeNote: 'Essential Regional Match',
  },
  'AB-': {
    group: 'AB-',
    antigens: 'A and B antigens, no Rh(D)',
    antibodies: 'None (universal plasma donor)',
    canDonateRedCellsTo: ['AB-', 'AB+'],
    canReceiveRedCellsFrom: ['O-', 'A-', 'B-', 'AB-'],
    canDonatePlasmaTo: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    canReceivePlasmaFrom: ['AB-', 'AB+'],
    badgeNote: 'Universal Plasma Donor',
  },
  'AB+': {
    group: 'AB+',
    antigens: 'A, B, and Rh(D) antigens',
    antibodies: 'None (universal plasma donor)',
    canDonateRedCellsTo: ['AB+'],
    canReceiveRedCellsFrom: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    canDonatePlasmaTo: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    canReceivePlasmaFrom: ['AB-', 'AB+'],
    badgeNote: 'Universal Red Cell Recipient',
  },
};

export function canDonateRedCells(donor: BloodGroup, recipient: BloodGroup): boolean {
  return COMPATIBILITY_MAP[donor].canDonateRedCellsTo.includes(recipient);
}
