'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const input = 'mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy';
const label = 'block text-sm font-semibold text-navy';
const fieldset = 'space-y-3';

const sectorOptions = [
  { value: 'commercial-fleet', label: 'Commercial Fleet / Logistics Depot' },
  { value: 'car-park-retail', label: 'Car Park / Retail / Hospitality' },
  { value: 'event-venue', label: 'Event / Temporary Venue' },
  { value: 'roadside-recovery', label: 'Roadside / Emergency Recovery' },
  { value: 'construction-offgrid', label: 'Construction / Off-Grid Site' },
  { value: 'dealership-service', label: 'Dealership / Service Centre' },
  { value: 'other', label: 'Other' },
];

const challengeOptions = [
  { value: 'grid-constraints', label: 'Grid constraints / limited fixed charger capacity' },
  { value: 'peak-demand', label: 'Temporary or seasonal peak demand' },
  { value: 'emergency-recovery', label: 'Emergency / stranded EV recovery' },
  { value: 'reduce-downtime', label: 'Reducing vehicle downtime (bringing the charger to the vehicle)' },
  { value: 'test-before-invest', label: 'Testing autonomous mobile charging before capital investment' },
];

const evCountOptions = [
  { value: '1-10', label: '1–10' },
  { value: '11-50', label: '11–50' },
  { value: '51-200', label: '51–200' },
  { value: '200+', label: '200+' },
  { value: 'planning', label: 'Not yet deployed (planning phase)' },
];

const dailyChargingOptions = [
  { value: '', label: 'Select (optional)' },
  { value: 'occasional', label: 'Occasional top-ups / emergency only' },
  { value: 'daily', label: 'Regular daily turnaround charging' },
  { value: 'overnight', label: 'Overnight depot support' },
];

const surfaceOptions = [
  { value: 'enclosed-private', label: 'Enclosed / private depot or car park (flat tarmac/concrete)' },
  { value: 'public-shared', label: 'Public / shared car park' },
  { value: 'unpaved-event', label: 'Unpaved / temporary event ground' },
  { value: 'unsure', label: 'Unsure — needs site assessment' },
];

const nextStepOptions = [
  { value: 'demonstration', label: 'Book a live ChargeRezQ demonstration at our site' },
  { value: 'pilot', label: 'Discuss a short-term paid/commercial pilot (4–12 weeks)' },
  { value: 'discovery', label: 'Initial discovery call & technical specification pack' },
];

const timeframeOptions = [
  { value: 'immediate', label: 'Immediate (0–3 months)' },
  { value: 'short-term', label: 'Short-term (3–6 months)' },
  { value: 'medium-term', label: 'Medium-term (6–12 months)' },
  { value: 'exploratory', label: 'Exploratory (12+ months)' },
];

export function PilotRegistrationForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [challenges, setChallenges] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');

  function handleChallengeChange(value: string, checked: boolean) {
    setChallenges(prev =>
      checked ? [...prev, value] : prev.filter(v => v !== value)
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');
    const formData = new FormData(e.currentTarget);
    const payload = {
      ...Object.fromEntries(formData.entries()),
      challenges,
    };
    try {
      const res = await fetch('/api/pilot-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.missing && Array.isArray(data.missing)) {
          setErrorMessage(`Missing required fields: ${data.missing.join(', ')}`);
        } else if (data.error) {
          setErrorMessage(data.error);
        } else {
          setErrorMessage(`Request failed with status ${res.status}`);
        }
        setStatus('error');
        return;
      }
      setStatus('success');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Network error - please check your connection');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-md border border-leaf/30 bg-leaf-100 p-6">
        <h3 className="text-lg font-bold text-navy">Thank you for registering your interest in ChargeRezQ.</h3>
        <p className="mt-2 text-sm text-slate-700">
          The Radiant Energy Systems team will review your requirements and contact you to discuss whether a demonstration or pilot opportunity is suitable.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate>
      {/* Section 1: Contact & Organisation Details */}
      <div className={fieldset}>
        <h3 className="text-lg font-bold text-navy border-b border-slate-200 pb-2">1. Contact & Organisation Details</h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={label}>Full Name *</label>
            <input id="fullName" name="fullName" required autoComplete="name" className={input} />
          </div>
          <div>
            <label htmlFor="jobTitle" className={label}>Job Title / Role</label>
            <input id="jobTitle" name="jobTitle" placeholder="e.g., Fleet Manager, Facilities Director" autoComplete="organization-title" className={input} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className={label}>Work Email *</label>
            <input id="email" name="email" type="email" required autoComplete="email" className={input} />
          </div>
          <div>
            <label htmlFor="phone" className={label}>Phone Number *</label>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" className={input} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="organisation" className={label}>Company / Organisation Name *</label>
            <input id="organisation" name="organisation" required autoComplete="organization" className={input} />
          </div>
          <div>
            <label htmlFor="siteLocation" className={label}>Site Postcode / City *</label>
            <input id="siteLocation" name="siteLocation" required autoComplete="postal-code" className={input} />
          </div>
        </div>
      </div>

      {/* Section 2: Use Case & Environment */}
      <div className={fieldset}>
        <h3 className="text-lg font-bold text-navy border-b border-slate-200 pb-2">2. Use Case & Environment</h3>

        <div>
          <label htmlFor="sector" className={label}>Primary Sector / Site Type *</label>
          <select id="sector" name="sector" required defaultValue="" className={input}>
            <option value="" disabled>Select your sector</option>
            {sectorOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sectorOther" className={label}>If &quot;Other&quot;, please specify</label>
          <input id="sectorOther" name="sectorOther" className={input} />
        </div>

        <div>
          <span className={label}>What is the primary challenge you are looking to solve? *</span>
          <p className="text-xs text-slate-500 mt-1 mb-3">Select all that apply</p>
          <div className="space-y-2">
            {challengeOptions.map((opt) => (
              <label key={opt.value} className="flex items-start gap-3 text-sm text-slate-700">
                <input
                  type="checkbox"
                  value={opt.value}
                  checked={challenges.includes(opt.value)}
                  onChange={(e) => handleChallengeChange(opt.value, e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-navy focus:ring-navy"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Fleet & Operational Scope */}
      <div className={fieldset}>
        <h3 className="text-lg font-bold text-navy border-b border-slate-200 pb-2">3. Fleet & Operational Scope</h3>

        <div>
          <label htmlFor="evCount" className={label}>Estimated Number of EVs / Plug-in Vehicles on Site *</label>
          <select id="evCount" name="evCount" required defaultValue="" className={input}>
            <option value="" disabled>Select range</option>
            {evCountOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="dailyCharging" className={label}>Daily Charging Requirement</label>
          <select id="dailyCharging" name="dailyCharging" className={input}>
            {dailyChargingOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <span className={label}>Available Surface & Access</span>
          <div className="mt-2 space-y-2">
            {surfaceOptions.map((opt) => (
              <label key={opt.value} className="flex items-start gap-3 text-sm text-slate-700">
                <input
                  type="radio"
                  name="surface"
                  value={opt.value}
                  className="mt-0.5 h-4 w-4 border-slate-300 text-navy focus:ring-navy"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Section 4: Pilot Readiness & Timeline */}
      <div className={fieldset}>
        <h3 className="text-lg font-bold text-navy border-b border-slate-200 pb-2">4. Pilot Readiness & Timeline</h3>

        <div>
          <span className={label}>Preferred Next Step *</span>
          <div className="mt-2 space-y-2">
            {nextStepOptions.map((opt) => (
              <label key={opt.value} className="flex items-start gap-3 text-sm text-slate-700">
                <input
                  type="radio"
                  name="nextStep"
                  value={opt.value}
                  required
                  className="mt-0.5 h-4 w-4 border-slate-300 text-navy focus:ring-navy"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="timeframe" className={label}>Target Timeframe *</label>
          <select id="timeframe" name="timeframe" required defaultValue="" className={input}>
            <option value="" disabled>Select timeframe</option>
            {timeframeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="notes" className={label}>Additional Notes / Site Constraints</label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            placeholder="e.g., height restrictions, security gates, specific connector requirements"
            className={input}
          />
        </div>
      </div>

      {/* Section 5: Consent & Submission */}
      <div className={fieldset}>
        <h3 className="text-lg font-bold text-navy border-b border-slate-200 pb-2">5. Consent & Submission</h3>

        {/* Honeypot – hidden from users, filled by bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <label className="flex items-start gap-3 text-sm text-slate-600">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-1 h-4 w-4 rounded border-slate-300 text-navy focus:ring-navy"
          />
          <span>
            I agree to Radiant Energy Systems processing these details to assess my demonstration/pilot request, as described in the{' '}
            <Link href="/privacy" className="text-link underline">Privacy Policy</Link>.
          </span>
        </label>

        {status === 'error' && (
          <div className="rounded-md bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            <p className="font-semibold">Submission failed</p>
            <p className="mt-1">{errorMessage || 'Unknown error'}</p>
            <p className="mt-2 text-red-600">
              Please try again or email us directly at{' '}
              <a href="mailto:info@radiantenergysystems.co.uk" className="underline">info@radiantenergysystems.co.uk</a>.
            </p>
          </div>
        )}

        <Button type="submit" variant="accent" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Submitting…' : 'Submit Pilot Request'}
        </Button>
      </div>
    </form>
  );
}
