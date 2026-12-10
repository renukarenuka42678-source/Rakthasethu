import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Siren,
  MapPin,
  Search,
  PlusCircle,
  CheckCircle2,
  ShieldAlert,
  HeartHandshake,
  X,
} from 'lucide-react';
import { BLOOD_GROUPS, BloodGroup, UrgencyLevel } from '../types/blood';
import { canDonateRedCells } from '../data/compatibility';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { PageTransition } from '../components/PageTransition';

export const RequestsPage: React.FC = () => {
  const { tokens } = useTheme();
  const { requests, currentDonor, togglePledgeRequest, addSampleRequest } = useAuth();

  const [groupFilter, setGroupFilter] = useState<'ALL' | BloodGroup>('ALL');
  const [urgencyFilter, setUrgencyFilter] = useState<'ALL' | UrgencyLevel>('ALL');
  const [query, setQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sample Request Creator Form (demo only)
  const [newPatient, setNewPatient] = useState('');
  const [newHospital, setNewHospital] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newGroup, setNewGroup] = useState<BloodGroup>('O-');
  const [newUrgency, setNewUrgency] = useState<UrgencyLevel>('Urgent');
  const [newUnits, setNewUnits] = useState('2');
  const [formErr, setFormErr] = useState<string | null>(null);
  const [formAddedNotice, setFormAddedNotice] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return requests.filter((req) => {
      if (groupFilter !== 'ALL' && req.bloodGroup !== groupFilter) return false;
      if (urgencyFilter !== 'ALL' && req.urgency !== urgencyFilter) return false;
      if (q) {
        const hay =
          `${req.patientLabel} ${req.hospitalName} ${req.location} ${req.city} ${req.department} ${req.perspectiveTag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [requests, groupFilter, urgencyFilter, query]);

  const handleAddSampleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr(null);
    if (!newPatient.trim() || !newHospital.trim() || !newCity.trim()) {
      setFormErr('Please enter sample patient label, hospital name, and city.');
      return;
    }
    addSampleRequest({
      bloodGroup: newGroup,
      unitsNeeded: Math.max(1, Math.min(10, Number(newUnits) || 1)),
      urgency: newUrgency,
      patientLabel: `${newPatient.trim()} (Sample Entry)`,
      hospitalName: `${newHospital.trim()} (Sample Hospital)`,
      location: newLocation.trim() || 'Central Ward',
      city: newCity.trim(),
      districtTag: 'Demo Request Entry',
      department: 'Hospital Blood Bank',
      perspectiveTag: 'Community Sample Entry',
      neededBy: 'Today (Sample Demo)',
      notes: 'Added locally in browser demo session.',
    });
    setNewPatient('');
    setNewHospital('');
    setNewLocation('');
    setNewCity('');
    setDrawerOpen(false);
    setFormAddedNotice(true);
    window.setTimeout(() => setFormAddedNotice(false), 3500);
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-tech text-xs font-bold uppercase tracking-widest"
              style={{
                background: 'rgba(212, 25, 60, 0.22)',
                border: `1px solid ${tokens.borderStrong}`,
                color: tokens.accentCoral,
              }}
            >
              <Siren className="h-3.5 w-3.5" />
              <span>Sample Hospital Dispatch · Demo Data Only</span>
            </span>
            <h1
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight"
              style={{ color: tokens.textPrimary }}
            >
              Urgent Blood Requests
            </h1>
            <p className="text-sm sm:text-base" style={{ color: tokens.textSecondary }}>
              Explore sample emergency requests, required blood groups, and patient locations across
              metro trauma wards, maternal care centers, and rural district links.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="rs-btn-secondary inline-flex shrink-0 items-center gap-2 self-start rounded-full px-4 py-2.5 text-xs font-semibold"
          >
            <PlusCircle className="h-4 w-4 text-[#38E8D8]" />
            <span>{drawerOpen ? 'Close Sample Form' : 'Add Sample Request (Demo)'}</span>
          </button>
        </header>

        {/* Disclaimer Banner */}
        <div
          className="rs-card flex items-start gap-3 rounded-2xl p-4 text-xs sm:text-sm"
          style={{ borderColor: tokens.accentAqua }}
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#38E8D8]" />
          <div style={{ color: tokens.textSecondary }}>
            <strong style={{ color: tokens.textPrimary }}>Sample Data Notice:</strong> All hospital
            names, patient identifiers, units, and locations below are fictional mockups created to
            demonstrate Rakthasethu’s workflow. For real medical emergencies, contact your nearest
            licensed blood bank or local emergency services immediately.
          </div>
        </div>

        {formAddedNotice && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-2xl p-3.5 text-xs font-semibold"
            style={{
              background: 'rgba(56, 232, 216, 0.14)',
              border: '1px solid rgba(56, 232, 216, 0.45)',
              color: tokens.textPrimary,
            }}
          >
            <CheckCircle2 className="h-4 w-4 text-[#38E8D8]" />
            <span>Sample blood request added to your local demo session.</span>
          </div>
        )}

        {/* Collapsible Add Sample Request Form */}
        {drawerOpen && (
          <form
            onSubmit={handleAddSampleRequest}
            className="rs-card-elevated rounded-3xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold" style={{ color: tokens.textPrimary }}>
                Post Sample Request (Stored Locally in Demo Session)
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close sample request form"
                className="rounded-full p-1 hover:opacity-80"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="sr-patient" className="block text-xs font-bold mb-1">
                  Sample Patient / Case Label *
                </label>
                <input
                  id="sr-patient"
                  type="text"
                  value={newPatient}
                  onChange={(e) => setNewPatient(e.target.value)}
                  placeholder="e.g. Sample Trauma Case #9"
                  className="rs-input"
                />
              </div>
              <div>
                <label htmlFor="sr-hospital" className="block text-xs font-bold mb-1">
                  Sample Hospital Name *
                </label>
                <input
                  id="sr-hospital"
                  type="text"
                  value={newHospital}
                  onChange={(e) => setNewHospital(e.target.value)}
                  placeholder="e.g. District General Hospital"
                  className="rs-input"
                />
              </div>
              <div>
                <label htmlFor="sr-city" className="block text-xs font-bold mb-1">
                  City *
                </label>
                <input
                  id="sr-city"
                  type="text"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  placeholder="e.g. Madurai"
                  className="rs-input"
                />
              </div>
              <div>
                <label htmlFor="sr-location" className="block text-xs font-bold mb-1">
                  Area / Ward Location
                </label>
                <input
                  id="sr-location"
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="e.g. Anna Nagar Medical Block"
                  className="rs-input"
                />
              </div>
              <div>
                <label htmlFor="sr-group" className="block text-xs font-bold mb-1">
                  Required Blood Group
                </label>
                <select
                  id="sr-group"
                  value={newGroup}
                  onChange={(e) => setNewGroup(e.target.value as BloodGroup)}
                  className="rs-input font-mono-tech font-bold"
                >
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="sr-urgency" className="block text-xs font-bold mb-1">
                    Urgency
                  </label>
                  <select
                    id="sr-urgency"
                    value={newUrgency}
                    onChange={(e) => setNewUrgency(e.target.value as UrgencyLevel)}
                    className="rs-input"
                  >
                    <option value="Critical">Critical</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Standard">Standard</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="sr-units" className="block text-xs font-bold mb-1">
                    Units
                  </label>
                  <input
                    id="sr-units"
                    type="number"
                    min={1}
                    max={10}
                    value={newUnits}
                    onChange={(e) => setNewUnits(e.target.value)}
                    className="rs-input"
                  />
                </div>
              </div>
            </div>
            {formErr && (
              <p role="alert" className="text-xs font-semibold text-[#FF6B7A]">
                {formErr}
              </p>
            )}
            <button type="submit" className="rs-btn-primary rounded-full px-5 py-2.5 text-xs font-bold">
              Add Sample Request
            </button>
          </form>
        )}

        {/* Filter Bar */}
        <div className="rs-card rounded-3xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FF6B7A]" />
              <input
                type="search"
                aria-label="Search sample requests by city, hospital, or department"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city, location, hospital, or department..."
                className="rs-input !pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {(['ALL', 'Critical', 'Urgent', 'Standard'] as const).map((urg) => (
                <button
                  key={urg}
                  type="button"
                  onClick={() => setUrgencyFilter(urg)}
                  className="rounded-full px-3.5 py-1.5 text-xs font-semibold transition"
                  style={{
                    background: urgencyFilter === urg ? '#D4193C' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${urgencyFilter === urg ? '#FF6B7A' : tokens.borderSubtle}`,
                    color: urgencyFilter === urg ? '#FFE7EA' : tokens.textSecondary,
                  }}
                >
                  {urg === 'ALL' ? 'All Urgencies' : urg}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by blood group">
            <button
              type="button"
              onClick={() => setGroupFilter('ALL')}
              className="rounded-xl px-3 py-1.5 font-mono-tech text-xs font-bold"
              style={{
                background: groupFilter === 'ALL' ? '#D4193C' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${groupFilter === 'ALL' ? '#FF6B7A' : tokens.borderSubtle}`,
                color: groupFilter === 'ALL' ? '#FFE7EA' : tokens.textSecondary,
              }}
            >
              ALL
            </button>
            {BLOOD_GROUPS.map((bg) => (
              <button
                key={bg}
                type="button"
                onClick={() => setGroupFilter(bg)}
                className="rounded-xl px-3 py-1.5 font-mono-tech text-xs font-bold"
                style={{
                  background: groupFilter === bg ? '#D4193C' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${groupFilter === bg ? '#FF6B7A' : tokens.borderSubtle}`,
                  color: groupFilter === bg ? '#FFE7EA' : tokens.textSecondary,
                }}
              >
                {bg}
              </button>
            ))}
          </div>
        </div>

        {/* Requests Grid */}
        {filtered.length === 0 ? (
          <div className="rs-card rounded-3xl p-10 text-center space-y-3">
            <p className="font-display text-xl font-bold" style={{ color: tokens.textPrimary }}>
              No sample requests match the selected filters
            </p>
            <button
              type="button"
              onClick={() => {
                setGroupFilter('ALL');
                setUrgencyFilter('ALL');
                setQuery('');
              }}
              className="rs-btn-secondary rounded-full px-5 py-2 text-xs font-semibold"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((req) => {
              const donorMatches = currentDonor
                ? canDonateRedCells(currentDonor.bloodGroup, req.bloodGroup)
                : false;
              const pledged = currentDonor?.pledgedRequestIds.includes(req.id) ?? false;

              return (
                <article
                  key={req.id}
                  className="rs-card rounded-3xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                            style={{
                              background:
                                req.urgency === 'Critical'
                                  ? 'rgba(212, 25, 60, 0.32)'
                                  : req.urgency === 'Urgent'
                                  ? 'rgba(192, 132, 252, 0.22)'
                                  : 'rgba(56, 232, 216, 0.16)',
                              color:
                                req.urgency === 'Critical'
                                  ? '#FFE7EA'
                                  : req.urgency === 'Urgent'
                                  ? tokens.accentViolet
                                  : tokens.accentAqua,
                            }}
                          >
                            {req.urgency} · Sample
                          </span>
                          <span className="text-[10px] font-mono-tech" style={{ color: tokens.textMuted }}>
                            {req.perspectiveTag}
                          </span>
                        </div>
                        <h2 className="font-display text-lg font-bold" style={{ color: tokens.textPrimary }}>
                          {req.patientLabel}
                        </h2>
                      </div>
                      <span className="shrink-0 rounded-2xl bg-gradient-to-br from-[#D4193C] to-[#8F001A] px-3.5 py-2 font-mono-tech text-xl font-extrabold text-[#FFE7EA] shadow-md">
                        {req.bloodGroup}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs" style={{ color: tokens.textSecondary }}>
                      <div className="font-semibold" style={{ color: tokens.textPrimary }}>
                        {req.hospitalName}
                      </div>
                      <div className="flex items-start gap-1.5">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38E8D8]" />
                        <span>
                          {req.location}, <strong>{req.city}</strong>
                        </span>
                      </div>
                      <div>
                        <strong>{req.unitsNeeded} units</strong> · {req.department} · {req.neededBy}
                      </div>
                      <p className="leading-relaxed" style={{ color: tokens.textMuted }}>
                        {req.notes}
                      </p>
                    </div>
                  </div>

                  <div
                    className="pt-3 border-t flex items-center justify-between gap-2"
                    style={{ borderColor: tokens.borderSubtle }}
                  >
                    {currentDonor ? (
                      <>
                        <span
                          className="text-[11px] font-semibold"
                          style={{ color: donorMatches ? tokens.accentAqua : tokens.textMuted }}
                        >
                          {donorMatches
                            ? `Compatible (${currentDonor.bloodGroup})`
                            : `Your group: ${currentDonor.bloodGroup}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => togglePledgeRequest(req.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                            pledged ? 'rs-btn-secondary' : 'rs-btn-primary'
                          }`}
                        >
                          {pledged ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#38E8D8]" />
                              <span>Pledged</span>
                            </>
                          ) : (
                            <>
                              <HeartHandshake className="h-3.5 w-3.5" />
                              <span>Pledge (Demo)</span>
                            </>
                          )}
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/compatibility"
                          className="text-xs font-semibold text-[#38E8D8] hover:underline"
                        >
                          Check compatibility
                        </Link>
                        <Link
                          to="/register"
                          className="rs-btn-primary rounded-full px-4 py-1.5 text-xs font-bold"
                        >
                          Register to Respond
                        </Link>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </PageTransition>
  );
};
