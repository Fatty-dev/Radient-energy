'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { enquiryTypes } from '@/data/site';
import { Button } from '@/components/ui/Button';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const input = 'mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy';
const label = 'block text-sm font-semibold text-navy';

export function EnquiryForm() {
  const params = useSearchParams();
  const preset = params.get('type') ?? '';
  const project = params.get('project') ?? '';
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-md border border-leaf/30 bg-leaf-100 p-6">
        <h3 className="text-lg font-bold">Thank you — your enquiry has been received.</h3>
        <p className="mt-2 text-sm text-slate-700">We will route it to the right conversation and come back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <input type="hidden" name="project" value={project} />

      <div>
        <label htmlFor="type" className={label}>Enquiry type</label>
        <select id="type" name="type" required defaultValue={preset} className={input}>
          <option value="" disabled>Select an enquiry type</option>
          {enquiryTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="name" className={label}>Full name</label><input id="name" name="name" required autoComplete="name" className={input} /></div>
        <div><label htmlFor="organisation" className={label}>Organisation</label><input id="organisation" name="organisation" required autoComplete="organization" className={input} /></div>
        <div><label htmlFor="email" className={label}>Work email</label><input id="email" name="email" type="email" required autoComplete="email" className={input} /></div>
        <div><label htmlFor="country" className={label}>Country (optional)</label><input id="country" name="country" autoComplete="country-name" className={input} /></div>
      </div>

      <div>
        <label htmlFor="message" className={label}>How can we help?</label>
        <textarea id="message" name="message" required rows={6} className={input} />
      </div>

      {/* Honeypot – hidden from users, filled by bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex items-start gap-3 text-sm text-slate-600">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 rounded border-slate-300 text-navy focus:ring-navy" />
        <span>I agree to Radiant Energy Systems Ltd using these details to respond to my enquiry, as described in the <Link href="/privacy" className="underline">privacy policy</Link>.</span>
      </label>

      {status === 'error' && <p className="text-sm text-red-600">Something went wrong sending your enquiry. Please try again or email us directly.</p>}

      <Button type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending…' : 'Send enquiry'}</Button>
    </form>
  );
}
