import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { validateAdminSession, getSessionToken } from '@/lib/auth/admin';
import type { Database } from '@/lib/supabase/types';

type PartnershipInsert = Database['public']['Tables']['partnerships']['Insert'];

// GET /api/admin/partnerships - List all partnerships
export async function GET() {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('partnerships')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST /api/admin/partnerships - Create partnership
export async function POST(request: NextRequest) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const supabase = createAdminClient();

    const insertData: PartnershipInsert = {
      id: body.id,
      eyebrow: body.eyebrow,
      heading: body.heading,
      intro: body.intro,
      bullets: body.bullets || [],
      note: body.note || null,
      cta: body.cta,
      enquiry_type: body.enquiry_type,
      show_on_home: body.show_on_home || false,
      home_title: body.home_title || null,
      home_text: body.home_text || null,
      sort_order: body.sort_order || 0,
      is_active: body.is_active ?? true,
    };

    const { data, error } = await supabase
      .from('partnerships')
      .insert(insertData)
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
