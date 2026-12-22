import { NextResponse } from 'next/server';
import { enquiryTypes } from '@/data/site';
import { createAdminClient } from '@/lib/supabase/admin';

const validTypes = new Set<string>(enquiryTypes.map((t) => t.value));
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  // Honeypot – silently accept bot submissions
  if (body.website) return NextResponse.json({ ok: true });

  const { type, name, organisation, email, country = '', message, consent, project = '' } = body;
  if (!validTypes.has(type) || !name?.trim() || !organisation?.trim() || !emailRe.test(email ?? '') || !message?.trim() || !consent) {
    return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 422 });
  }

  const typeLabel = enquiryTypes.find((t) => t.value === type)?.label ?? type;
  const text = [
    `Enquiry type: ${typeLabel}`,
    project && `Project: ${project}`,
    `Name: ${name}`,
    `Organisation: ${organisation}`,
    `Email: ${email}`,
    country && `Country: ${country}`,
    '',
    message,
  ].filter(Boolean).join('\n');

  // Save enquiry to database
  try {
    const supabase = createAdminClient();
    await supabase.from('enquiries').insert({
      type,
      name: name.trim(),
      organisation: organisation.trim(),
      email: email.trim(),
      country: country.trim() || null,
      message: message.trim(),
      status: 'new',
    });
  } catch (err) {
    console.error('Failed to save enquiry to database:', err);
    // Continue even if database save fails - we still want to send the email
  }

  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL ?? 'website@example.com',
        to: process.env.ENQUIRY_TO_EMAIL,
        reply_to: email,
        subject: `[Website enquiry] ${typeLabel} — ${organisation}`,
        text,
      }),
    });
    if (!res.ok) return NextResponse.json({ error: 'Delivery failed' }, { status: 502 });
  } else {
    console.info('[enquiry]\n' + text); // Replace with CRM / email integration
  }

  return NextResponse.json({ ok: true });
}
