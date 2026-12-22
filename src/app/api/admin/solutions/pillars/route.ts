import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { validateAdminSession, getSessionToken } from '@/lib/auth/admin';
import type { Database } from '@/lib/supabase/types';

type PillarInsert = Database['public']['Tables']['solutions_pillars']['Insert'];

// GET /api/admin/solutions/pillars - List all pillars
export async function GET() {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('solutions_pillars')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST /api/admin/solutions/pillars - Create pillar
export async function POST(request: NextRequest) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const supabase = createAdminClient();

    const insertData: PillarInsert = {
      number: body.number,
      slug: body.slug,
      title: body.title,
      short_title: body.short_title,
      icon: body.icon,
      tone: body.tone,
      tone_label: body.tone_label,
      home_summary: body.home_summary,
      description: body.description,
      tags: body.tags || [],
      connects: body.connects,
      seen_in: body.seen_in || [],
      sort_order: body.sort_order || 0,
      is_active: body.is_active ?? true,
    };

    const { data, error } = await supabase
      .from('solutions_pillars')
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
