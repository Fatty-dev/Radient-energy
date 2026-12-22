import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { validateAdminSession, getSessionToken } from '@/lib/auth/admin';
import type { Database } from '@/lib/supabase/types';

type ProjectInsert = Database['public']['Tables']['projects']['Insert'];

// GET /api/admin/projects - List all projects
export async function GET() {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST /api/admin/projects - Create a new project
export async function POST(request: NextRequest) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const supabase = createAdminClient();

    // Check if slug already exists
    const { data: existing } = await supabase
      .from('projects')
      .select('id')
      .eq('slug', body.slug)
      .single();

    if (existing) {
      return NextResponse.json({ error: 'A project with this slug already exists' }, { status: 400 });
    }

    const insertData: ProjectInsert = {
      slug: body.slug,
      name: body.name,
      short_name: body.short_name,
      family: body.family,
      status: body.status,
      status_label: body.status_label,
      featured: body.featured || false,
      tagline: body.tagline,
      summary: body.summary,
      home_summary: body.home_summary,
      applications_line: body.applications_line,
      image: body.image || null,
      image_alt: body.image_alt,
      image_placeholder: body.image_placeholder,
      concept: body.concept,
      is_concept: body.is_concept || false,
      combines: body.combines,
      applications: body.applications,
      status_panel: body.status_panel,
      related: body.related || [],
      is_active: body.is_active ?? true,
    };

    const { data, error } = await supabase
      .from('projects')
      .insert(insertData)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
