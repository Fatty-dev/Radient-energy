import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { validateAdminSession, getSessionToken } from '@/lib/auth/admin';
import type { Database } from '@/lib/supabase/types';

type ProductInsert = Database['public']['Tables']['products']['Insert'];

// GET /api/admin/products - List all products
export async function GET(request: NextRequest) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createAdminClient();
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get('category');
  const includeInactive = searchParams.get('includeInactive') === 'true';

  let query = supabase
    .from('products')
    .select('*')
    .order('sort_order')
    .order('created_at', { ascending: false });

  if (category) {
    query = query.eq('category', category);
  }

  if (!includeInactive) {
    query = query.eq('is_active', true);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// POST /api/admin/products - Create product
export async function POST(request: NextRequest) {
  const token = await getSessionToken();
  if (!token || !(await validateAdminSession(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const supabase = createAdminClient();

    // Validate required fields
    const requiredFields = ['id', 'name', 'part_no', 'category', 'price', 'image', 'description'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const insertData: ProductInsert = {
      id: body.id,
      name: body.name,
      part_no: body.part_no,
      supplier_part_no: body.supplier_part_no || null,
      category: body.category,
      subcategory: body.subcategory || null,
      price: body.price,
      image: body.image,
      description: body.description,
      features: body.features || [],
      specifications: body.specifications || [],
      warranty: body.warranty || null,
      notes: body.notes || [],
      is_active: body.is_active ?? true,
      sort_order: body.sort_order ?? 0,
    };

    const { data, error } = await supabase
      .from('products')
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
