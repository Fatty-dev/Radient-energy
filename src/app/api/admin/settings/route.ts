import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { validateAdminSession, getSessionToken } from '@/lib/auth/admin';
import type { Database } from '@/lib/supabase/types';

type SettingsUpdate = Database['public']['Tables']['site_settings']['Update'];

// GET /api/admin/settings - Get site settings
export async function GET() {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 1)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// PUT /api/admin/settings - Update site settings
export async function PUT(request: NextRequest) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const supabase = createAdminClient();

    const updateData: SettingsUpdate = {
      name: body.name,
      short_name: body.short_name,
      description: body.description,
      tagline: body.tagline,
      address: body.address,
      email: body.email,
      phone: body.phone,
      linkedin: body.linkedin || null,
      jurisdiction: body.jurisdiction,
      company_number: body.company_number,
      year: body.year,
      disclaimer: body.disclaimer || null,
    };

    const { data, error } = await supabase
      .from('site_settings')
      .update(updateData)
      .eq('id', 1)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
