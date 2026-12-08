import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe/client';
import { createServerClient } from '@/lib/supabase/server';
import { sendOrderEmails } from '@/lib/email/resend';
import Stripe from 'stripe';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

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

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature || !webhookSecret) {
      console.error('Missing signature or webhook secret');
      return NextResponse.json(
        { error: 'Missing signature or webhook secret' },
        { status: 400 }
      );
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json(
        { error: 'Webhook signature verification failed' },
        { status: 400 }
      );
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleSuccessfulPayment(session);
        break;
      }
      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.error('Payment failed:', paymentIntent.id);
        break;
      }
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}

async function handleSuccessfulPayment(session: Stripe.Checkout.Session) {
  const supabase = createServerClient();

  // Parse metadata
  const metadata = session.metadata || {};
  const itemsJson = metadata.itemsJson;
  const items = itemsJson ? JSON.parse(itemsJson) : [];
  const shippingAddressJson = metadata.shippingAddress;
  const shippingAddressData = shippingAddressJson ? JSON.parse(shippingAddressJson) : {};

  // Get shipping details from Stripe if collected
  const stripeShipping = session.collected_information?.shipping_details;
  const customerDetails = session.customer_details;

  // Calculate totals
  const subtotal = items.reduce((sum: number, item: { price: number; qty: number }) =>
    sum + item.price * item.qty, 0
  );
  const vat = subtotal * 0.2;
  const total = (session.amount_total || 0) / 100; // Convert from pence

  // Generate IDs
  const orderId = generateUUID();
  const orderNumber = generateOrderNumber();

  // Build shipping address
  const shippingAddress = {
    first_name: metadata.customerName?.split(' ')[0] || '',
    last_name: metadata.customerName?.split(' ').slice(1).join(' ') || '',
    email: customerDetails?.email || session.customer_email || '',
    phone: customerDetails?.phone || metadata.customerPhone || '',
    company: metadata.customerCompany || null,
    address_line_1: stripeShipping?.address?.line1 || shippingAddressData.line1 || '',
    address_line_2: stripeShipping?.address?.line2 || null,
    city: stripeShipping?.address?.city || shippingAddressData.city || '',
    postcode: stripeShipping?.address?.postal_code || shippingAddressData.postal_code || '',
    country: stripeShipping?.address?.country || shippingAddressData.country || 'United Kingdom',
  };

  // Create order in database
  const { error: orderError } = await supabase
    .from('orders')
    .insert({
      id: orderId,
      order_number: orderNumber,
      guest_email: customerDetails?.email || session.customer_email || '',
      subtotal,
      vat,
      shipping: 0,
      total,
      shipping_address: shippingAddress,
      billing_address: null,
      notes: metadata.notes || null,
      status: 'confirmed', // Payment confirmed by Stripe
    } as never);

  if (orderError) {
    console.error('Error creating order:', orderError);
    throw new Error('Failed to create order in database');
  }

  // Create order items
  const orderItems = items.map((item: { id: string; name: string; partNo: string; qty: number; price: number }) => ({
    id: generateUUID(),
    order_id: orderId,
    product_id: item.id,
    product_name: item.name,
    product_part_no: item.partNo,
    quantity: item.qty,
    unit_price: item.price,
    total_price: item.price * item.qty,
  }));

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems as never);

  if (itemsError) {
    console.error('Error creating order items:', itemsError);
  }

  console.log(`Order ${orderNumber} created successfully for session ${session.id}`);

  // Send confirmation emails
  const customerEmail = customerDetails?.email || session.customer_email || '';
  const customerName = `${shippingAddress.first_name} ${shippingAddress.last_name}`.trim();

  if (customerEmail) {
    await sendOrderEmails({
      orderNumber,
      customerEmail,
      customerName,
      items: orderItems.map((item: { product_name: string; product_part_no: string; quantity: number; unit_price: number; total_price: number }) => ({
        product_name: item.product_name,
        product_part_no: item.product_part_no,
        quantity: item.quantity,
        unit_price: item.unit_price,
        total_price: item.total_price,
      })),
      subtotal,
      vat,
      total,
      shippingAddress,
      notes: metadata.notes || null,
    });
  } else {
    console.warn(`[Email] No customer email for order ${orderNumber}, skipping emails`);
  }
}
