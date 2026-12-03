import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe/client';
import type Stripe from 'stripe';

interface CartItem {
  productId: string;
  productName: string;
  productPartNo: string;
  quantity: number;
  unitPrice: number;
  image?: string;
}

interface CheckoutRequest {
  items: CartItem[];
  customerEmail: string;
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    company?: string;
    addressLine1: string;
    city: string;
    postcode: string;
    country: string;
  };
  notes?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutRequest = await request.json();
    const { items, customerEmail, shippingAddress, notes } = body;

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'No items in cart' },
        { status: 400 }
      );
    }

    // Create line items for Stripe
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map((item) => ({
      price_data: {
        currency: 'gbp',
        product_data: {
          name: item.productName,
          description: `Part No: ${item.productPartNo}`,
        },
        unit_amount: Math.round(item.unitPrice * 100), // Stripe uses pence
      },
      quantity: item.quantity,
    }));

    // Add VAT as a separate line item
    // For UK businesses, we calculate VAT at 20%
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const vatAmount = Math.round(subtotal * 0.2 * 100); // 20% VAT in pence

    lineItems.push({
      price_data: {
        currency: 'gbp',
        product_data: {
          name: 'VAT (20%)',
          description: 'Value Added Tax',
        },
        unit_amount: vatAmount,
      },
      quantity: 1,
    });

    // Get the base URL for redirects
    const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: 'payment',
      customer_email: customerEmail,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout?canceled=true`,
      metadata: {
        customerName: `${shippingAddress.firstName} ${shippingAddress.lastName}`,
        customerPhone: shippingAddress.phone,
        customerCompany: shippingAddress.company || '',
        shippingAddress: JSON.stringify({
          line1: shippingAddress.addressLine1,
          city: shippingAddress.city,
          postal_code: shippingAddress.postcode,
          country: shippingAddress.country,
        }),
        notes: notes || '',
        itemsJson: JSON.stringify(items.map(i => ({
          id: i.productId,
          name: i.productName,
          partNo: i.productPartNo,
          qty: i.quantity,
          price: i.unitPrice,
        }))),
      },
      shipping_address_collection: {
        allowed_countries: ['GB'],
      },
      phone_number_collection: {
        enabled: true,
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
