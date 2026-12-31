import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sectorLabels: Record<string, string> = {
  'commercial-fleet': 'Commercial Fleet / Logistics Depot',
  'car-park-retail': 'Car Park / Retail / Hospitality',
  'event-venue': 'Event / Temporary Venue',
  'roadside-recovery': 'Roadside / Emergency Recovery',
  'construction-offgrid': 'Construction / Off-Grid Site',
  'dealership-service': 'Dealership / Service Centre',
  'other': 'Other',
};

const challengeLabels: Record<string, string> = {
  'grid-constraints': 'Grid constraints / limited fixed charger capacity',
  'peak-demand': 'Temporary or seasonal peak demand',
  'emergency-recovery': 'Emergency / stranded EV recovery',
  'reduce-downtime': 'Reducing vehicle downtime',
  'test-before-invest': 'Testing autonomous mobile charging before capital investment',
};

const evCountLabels: Record<string, string> = {
  '1-10': '1–10',
  '11-50': '11–50',
  '51-200': '51–200',
  '200+': '200+',
  'planning': 'Not yet deployed (planning phase)',
};

const dailyChargingLabels: Record<string, string> = {
  'occasional': 'Occasional top-ups / emergency only',
  'daily': 'Regular daily turnaround charging',
  'overnight': 'Overnight depot support',
};

const surfaceLabels: Record<string, string> = {
  'enclosed-private': 'Enclosed / private depot or car park',
  'public-shared': 'Public / shared car park',
  'unpaved-event': 'Unpaved / temporary event ground',
  'unsure': 'Unsure — needs site assessment',
};

const nextStepLabels: Record<string, string> = {
  'demonstration': 'Book a live ChargeRezQ demonstration',
  'pilot': 'Discuss a short-term pilot (4–12 weeks)',
  'discovery': 'Initial discovery call & technical specification pack',
};

const timeframeLabels: Record<string, string> = {
  'immediate': 'Immediate (0–3 months)',
  'short-term': 'Short-term (3–6 months)',
  'medium-term': 'Medium-term (6–12 months)',
  'exploratory': 'Exploratory (12+ months)',
};

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  // Honeypot – silently accept bot submissions
  if (body.website) return NextResponse.json({ ok: true });

  const {
    fullName,
    jobTitle = '',
    email,
    phone,
    organisation,
    siteLocation,
    sector,
    sectorOther = '',
    challenges = [],
    evCount,
    dailyCharging = '',
    surface = '',
    nextStep,
    timeframe,
    notes = '',
    consent,
  } = body as Record<string, string | string[]>;

  // Validate required fields
  const missingFields: string[] = [];
  if (!fullName?.toString().trim()) missingFields.push('fullName');
  if (!emailRe.test(email?.toString() ?? '')) missingFields.push('email');
  if (!phone?.toString().trim()) missingFields.push('phone');
  if (!organisation?.toString().trim()) missingFields.push('organisation');
  if (!siteLocation?.toString().trim()) missingFields.push('siteLocation');
  if (!sector?.toString().trim()) missingFields.push('sector');
  if (!Array.isArray(challenges) || challenges.length === 0) missingFields.push('challenges');
  if (!evCount?.toString().trim()) missingFields.push('evCount');
  if (!nextStep?.toString().trim()) missingFields.push('nextStep');
  if (!timeframe?.toString().trim()) missingFields.push('timeframe');
  if (!consent) missingFields.push('consent');

  if (missingFields.length > 0) {
    console.error('Pilot registration validation failed. Missing fields:', missingFields);
    return NextResponse.json({ error: 'Missing or invalid fields', missing: missingFields }, { status: 422 });
  }

  // Format challenges for display
  const challengesList = (challenges as string[])
    .map(c => challengeLabels[c] || c)
    .join('\n  - ');

  // Build email text
  const text = [
    '=== ChargeRezQ Pilot Registration ===',
    '',
    '--- Contact & Organisation ---',
    `Name: ${fullName}`,
    jobTitle && `Job Title: ${jobTitle}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Organisation: ${organisation}`,
    `Site Location: ${siteLocation}`,
    '',
    '--- Use Case & Environment ---',
    `Sector: ${sectorLabels[sector as string] || sector}`,
    sectorOther && `Sector (Other): ${sectorOther}`,
    `Challenges:`,
    `  - ${challengesList}`,
    '',
    '--- Fleet & Operational Scope ---',
    `EV Count: ${evCountLabels[evCount as string] || evCount}`,
    dailyCharging && `Daily Charging: ${dailyChargingLabels[dailyCharging as string] || dailyCharging}`,
    surface && `Surface & Access: ${surfaceLabels[surface as string] || surface}`,
    '',
    '--- Pilot Readiness & Timeline ---',
    `Preferred Next Step: ${nextStepLabels[nextStep as string] || nextStep}`,
    `Target Timeframe: ${timeframeLabels[timeframe as string] || timeframe}`,
    notes && `Additional Notes: ${notes}`,
  ].filter(Boolean).join('\n');

  // Save to database (only if Supabase is configured)
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const supabase = createAdminClient();
      await supabase.from('pilot_registrations').insert({
        full_name: (fullName as string).trim(),
        job_title: (jobTitle as string).trim() || null,
        email: (email as string).trim(),
        phone: (phone as string).trim(),
        organisation: (organisation as string).trim(),
        site_location: (siteLocation as string).trim(),
        sector: sector as string,
        sector_other: (sectorOther as string).trim() || null,
        challenges: challenges as string[],
        ev_count: evCount as string,
        daily_charging: (dailyCharging as string) || null,
        surface: (surface as string) || null,
        next_step: nextStep as string,
        timeframe: timeframe as string,
        notes: (notes as string).trim() || null,
        status: 'new',
      });
    } catch (err) {
      console.error('Failed to save pilot registration to database:', err);
      // Continue even if database save fails - we still want to send the email
    }
  }

  // Send email notification
  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL ?? 'onboarding@resend.dev',
          to: process.env.ENQUIRY_TO_EMAIL,
          reply_to: email as string,
          subject: `[ChargeRezQ Pilot] ${nextStepLabels[nextStep as string] || nextStep} — ${organisation}`,
          text,
        }),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        console.error('Resend API error:', res.status, errorData);
        return NextResponse.json({
          error: `Email delivery failed: ${errorData.message || res.statusText}`
        }, { status: 502 });
      }
    } catch (err) {
      console.error('Failed to send email:', err);
      return NextResponse.json({
        error: 'Email service error - please try again'
      }, { status: 502 });
    }
  } else {
    console.info('[pilot-registration]\n' + text);
  }

  return NextResponse.json({ ok: true });
}
