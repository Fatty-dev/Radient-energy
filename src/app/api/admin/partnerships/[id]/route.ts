import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { validateAdminSession, getSessionToken } from '@/lib/auth/admin';
import type { Database } from '@/lib/supabase/types';

type PartnershipUpdate = Database['public']['Tables']['partnerships']['Update'];

// GET /api/admin/partnerships/[id]
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('partnerships')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: 'Partnership not found' }, { status: 404 });
  }

  return NextResponse.json(data);
}

// PUT /api/admin/partnerships/[id]
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    const supabase = createAdminClient();

    const updateData: PartnershipUpdate = {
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
      .update(updateData)
      .eq('id', id)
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

// DELETE /api/admin/partnerships/[id]
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const supabase = createAdminClient();
  const { error } = await supabase.from('partnerships').delete().eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
