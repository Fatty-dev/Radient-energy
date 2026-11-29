import { createClient } from '@/lib/supabase/client';

interface AddressData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  postcode: string;
  country: string;
}

export interface CreateOrderData {
  items: {
    productId: string;
    productName: string;
    productPartNo: string;
    quantity: number;
    unitPrice: number;
  }[];
  shippingAddress: AddressData;
  billingAddress?: AddressData;
  notes?: string;
  guestEmail: string;
}

type Json = Record<string, unknown>;

function addressToJson(addr: AddressData): Json {
  return {
    first_name: addr.firstName,
    last_name: addr.lastName,
    email: addr.email,
    phone: addr.phone,
    company: addr.company,
    address_line_1: addr.addressLine1,
    address_line_2: addr.addressLine2,
    city: addr.city,
    postcode: addr.postcode,
    country: addr.country,
  };
}

function generateOrderNumber(): string {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `RES-${dateStr}-${random}`;
}

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export async function createOrder(data: CreateOrderData): Promise<{ orderNumber: string | null; error: string | null }> {
  const supabase = createClient();

  // Calculate totals
  const subtotal = data.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const vat = subtotal * 0.2;
  const shipping = 0;
  const total = subtotal + vat + shipping;

  // Generate IDs client-side
  const orderId = generateUUID();
  const orderNumber = generateOrderNumber();

  // Create the order (no .select() to avoid needing SELECT policy)
  const { error: orderError } = await supabase
    .from('orders')
    .insert({
      id: orderId,
      order_number: orderNumber,
      guest_email: data.guestEmail,
      subtotal,
      vat,
      shipping,
      total,
      shipping_address: addressToJson(data.shippingAddress),
      billing_address: data.billingAddress ? addressToJson(data.billingAddress) : null,
      notes: data.notes || null,
      status: 'pending',
    } as never);

  if (orderError) {
    console.error('Error creating order:', JSON.stringify(orderError, null, 2));
    return { orderNumber: null, error: orderError.message || 'Failed to create order.' };
  }

  // Create order items
  const orderItems = data.items.map((item) => ({
    id: generateUUID(),
    order_id: orderId,
    product_id: item.productId,
    product_name: item.productName,
    product_part_no: item.productPartNo,
    quantity: item.quantity,
    unit_price: item.unitPrice,
    total_price: item.unitPrice * item.quantity,
  }));

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems as never);

  if (itemsError) {
    console.error('Error creating order items:', itemsError);
    return { orderNumber, error: `Order created but items may not have been saved.` };
  }

  return { orderNumber, error: null };
}
