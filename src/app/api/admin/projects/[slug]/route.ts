import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { validateAdminSession, getSessionToken } from '@/lib/auth/admin';
import type { Database } from '@/lib/supabase/types';

type ProjectUpdate = Database['public']['Tables']['projects']['Update'];

// GET /api/admin/projects/[slug] - Get a single project
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { slug } = await params;
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  }

  return NextResponse.json(data);
}

// PUT /api/admin/projects/[slug] - Update a project
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { slug } = await params;

  try {
    const body = await request.json();
    const supabase = createAdminClient();

    // If slug is being changed, check for conflicts
    if (body.slug && body.slug !== slug) {
      const { data: existing } = await supabase
        .from('projects')
        .select('id')
        .eq('slug', body.slug)
        .single();

      if (existing) {
        return NextResponse.json({ error: 'A project with this slug already exists' }, { status: 400 });
      }
    }

    const updateData: ProjectUpdate = {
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
      is_active: body.is_active,
    };

    const { data, error } = await supabase
      .from('projects')
      .update(updateData)
      .eq('slug', slug)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

// DELETE /api/admin/projects/[slug] - Delete a project
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { slug } = await params;
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('slug', slug);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
