import React, { createContext, useContext, useEffect, useState } from 'react';
import { SAMPLE_BLOOD_REQUESTS, SAMPLE_DEMO_ACCOUNTS } from '../data/sampleData';
import { BloodRequestItem, DonorProfile, RegistrationDraft } from '../types/blood';

interface AuthContextValue {
  currentDonor: DonorProfile | null;
  registeredDemoAccounts: DonorProfile[];
  requests: BloodRequestItem[];
  registerDemoDonor: (draft: RegistrationDraft) => DonorProfile;
  loginDemoDonor: (identifier: string) => { ok: boolean; error?: string; donor?: DonorProfile };
  loginWithDemoPreset: (id: string) => DonorProfile | null;
  logoutDemo: () => void;
  togglePledgeRequest: (requestId: string) => void;
  addSampleRequest: (req: Omit<BloodRequestItem, 'id' | 'isSample'>) => void;
}

const DONOR_STORAGE_KEY = 'rakthasethu_demo_donor_v1';
const ACCOUNTS_STORAGE_KEY = 'rakthasethu_demo_accounts_v1';
const REQUESTS_STORAGE_KEY = 'rakthasethu_sample_requests_v1';

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [registeredDemoAccounts, setRegisteredDemoAccounts] = useState<DonorProfile[]>(() => {
    try {
      const saved = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as DonorProfile[];
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_DEMO_ACCOUNTS;
      }
    } catch {
      // ignore
    }
    return SAMPLE_DEMO_ACCOUNTS;
  });

  const [currentDonor, setCurrentDonor] = useState<DonorProfile | null>(() => {
    try {
      const saved = localStorage.getItem(DONOR_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as DonorProfile) : null;
    } catch {
      return null;
    }
  });

  const [requests, setRequests] = useState<BloodRequestItem[]>(() => {
    try {
      const saved = localStorage.getItem(REQUESTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BloodRequestItem[];
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_BLOOD_REQUESTS;
      }
    } catch {
      // ignore
    }
    return SAMPLE_BLOOD_REQUESTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(registeredDemoAccounts));
    } catch {
      // ignore
    }
  }, [registeredDemoAccounts]);

  useEffect(() => {
    try {
      if (currentDonor) {
        localStorage.setItem(DONOR_STORAGE_KEY, JSON.stringify(currentDonor));
      } else {
        localStorage.removeItem(DONOR_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [currentDonor]);

  useEffect(() => {
    try {
      localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(requests));
    } catch {
      // ignore
    }
  }, [requests]);

  const registerDemoDonor = (draft: RegistrationDraft): DonorProfile => {
    const cleanName = draft.name.trim();
    const fallbackEmail = `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '.') || 'donor'}@demo.rakthasethu`;
    const newDonor: DonorProfile = {
      id: `DEMO-RS-${Math.floor(200 + Math.random() * 799)}`,
      name: cleanName,
      age: Number(draft.age),
      gender: draft.gender || 'other',
      weightKg: Number(draft.weightKg),
      bloodGroup: draft.bloodGroup || 'O+',
      address: draft.address.trim(),
      city: draft.city.trim(),
      lastDonated: draft.lastDonated || 'NO',
      donatedWithinCooldown: draft.donatedWithinCooldown,
      email: draft.email.trim() || fallbackEmail,
      phoneNumber: draft.phoneNumber.trim(),
      isDemoAccount: true,
      createdAt: new Date().toISOString(),
      pledgedRequestIds: [],
    };

    setRegisteredDemoAccounts((prev) => [newDonor, ...prev.filter((a) => a.email !== newDonor.email)]);
    setCurrentDonor(newDonor);
    return newDonor;
  };

  const loginDemoDonor = (identifier: string) => {
    const q = identifier.trim().toLowerCase();
    const phoneDigits = q.replace(/\D/g, '');
    const isPhoneNumber = /^[+\d\s().-]+$/.test(q) && phoneDigits.length > 0;
    if (!q) {
      return { ok: false, error: 'Please enter your phone number, demo donor name, email, or Demo ID.' };
    }
    const found = registeredDemoAccounts.find(
      (acc) =>
        acc.email.toLowerCase() === q ||
        acc.name.toLowerCase().includes(q) ||
        acc.id.toLowerCase() === q ||
        (isPhoneNumber && acc.phoneNumber?.replace(/\D/g, '') === phoneDigits)
    );
    if (!found) {
      return {
        ok: false,
        error:
          'No matching demo donor found in this browser session. Register a new demo profile or select one of the quick demo accounts below.',
      };
    }
    setCurrentDonor(found);
    return { ok: true, donor: found };
  };

  const loginWithDemoPreset = (id: string) => {
    const found = registeredDemoAccounts.find((a) => a.id === id) || SAMPLE_DEMO_ACCOUNTS[0];
    if (found) {
      setCurrentDonor(found);
      return found;
    }
    return null;
  };

  const logoutDemo = () => {
    setCurrentDonor(null);
  };

  const togglePledgeRequest = (requestId: string) => {
    if (!currentDonor) return;
    const exists = currentDonor.pledgedRequestIds.includes(requestId);
    const updatedIds = exists
      ? currentDonor.pledgedRequestIds.filter((id) => id !== requestId)
      : [...currentDonor.pledgedRequestIds, requestId];

    const updatedDonor: DonorProfile = {
      ...currentDonor,
      pledgedRequestIds: updatedIds,
    };
    setCurrentDonor(updatedDonor);
    setRegisteredDemoAccounts((prev) =>
      prev.map((a) => (a.id === updatedDonor.id ? updatedDonor : a))
    );
  };

  const addSampleRequest = (req: Omit<BloodRequestItem, 'id' | 'isSample'>) => {
    const created: BloodRequestItem = {
      ...req,
      id: `REQ-SAMPLE-${Math.floor(100 + Math.random() * 899)}`,
      isSample: true,
    };
    setRequests((prev) => [created, ...prev]);
  };

  return (
    <AuthContext.Provider
      value={{
        currentDonor,
        registeredDemoAccounts,
        requests,
        registerDemoDonor,
        loginDemoDonor,
        loginWithDemoPreset,
        logoutDemo,
        togglePledgeRequest,
        addSampleRequest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
