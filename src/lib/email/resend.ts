interface OrderItem {
  product_name: string;
  product_part_no: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

interface ShippingAddress {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company?: string | null;
  address_line_1: string;
  address_line_2?: string | null;
  city: string;
  postcode: string;
  country: string;
}

interface OrderEmailData {
  orderNumber: string;
  customerEmail: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  vat: number;
  total: number;
  shippingAddress: ShippingAddress;
  notes?: string | null;
}

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL = process.env.ORDER_FROM_EMAIL || 'orders@radiantenergysystems.co.uk';
const ADMIN_EMAIL = process.env.ORDER_ADMIN_EMAIL || 'info@radiantenergysystems.co.uk';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(amount);
}

function generateCustomerEmailHtml(data: OrderEmailData): string {
  const itemsHtml = data.items
    .map(
      (item) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
          <strong>${item.product_name}</strong><br>
          <span style="color: #6b7280; font-size: 14px;">Part No: ${item.product_part_no}</span>
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">${item.quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">${formatCurrency(item.unit_price)}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">${formatCurrency(item.total_price)}</td>
      </tr>
    `
    )
    .join('');

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Confirmation</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #1f2937; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <h1 style="color: #059669; margin: 0;">Radiant Energy Systems</h1>
    <p style="color: #6b7280; margin-top: 5px;">Order Confirmation</p>
  </div>

  <div style="background-color: #ecfdf5; border-radius: 8px; padding: 20px; margin-bottom: 30px;">
    <h2 style="margin: 0 0 10px 0; color: #059669;">Thank you for your order!</h2>
    <p style="margin: 0; color: #065f46;">Your order <strong>${data.orderNumber}</strong> has been confirmed and is being processed.</p>
  </div>

  <h3 style="border-bottom: 2px solid #059669; padding-bottom: 10px;">Order Details</h3>

  <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
    <thead>
      <tr style="background-color: #f3f4f6;">
        <th style="padding: 12px; text-align: left;">Product</th>
        <th style="padding: 12px; text-align: center;">Qty</th>
        <th style="padding: 12px; text-align: right;">Price</th>
        <th style="padding: 12px; text-align: right;">Total</th>
      </tr>
    </thead>
    <tbody>
      ${itemsHtml}
    </tbody>
  </table>

  <table style="width: 100%; margin-bottom: 30px;">
    <tr>
      <td style="padding: 8px 0; color: #6b7280;">Subtotal:</td>
      <td style="padding: 8px 0; text-align: right;">${formatCurrency(data.subtotal)}</td>
    </tr>
    <tr>
      <td style="padding: 8px 0; color: #6b7280;">VAT (20%):</td>
      <td style="padding: 8px 0; text-align: right;">${formatCurrency(data.vat)}</td>
    </tr>
    <tr style="font-size: 18px; font-weight: bold;">
      <td style="padding: 12px 0; border-top: 2px solid #e5e7eb;">Total:</td>
      <td style="padding: 12px 0; border-top: 2px solid #e5e7eb; text-align: right; color: #059669;">${formatCurrency(data.total)}</td>
    </tr>
  </table>

  <h3 style="border-bottom: 2px solid #059669; padding-bottom: 10px;">Shipping Address</h3>
  <div style="background-color: #f9fafb; border-radius: 8px; padding: 15px; margin-bottom: 30px;">
    <p style="margin: 0;">
      ${data.shippingAddress.first_name} ${data.shippingAddress.last_name}<br>
      ${data.shippingAddress.company ? `${data.shippingAddress.company}<br>` : ''}
      ${data.shippingAddress.address_line_1}<br>
      ${data.shippingAddress.address_line_2 ? `${data.shippingAddress.address_line_2}<br>` : ''}
      ${data.shippingAddress.city}<br>
      ${data.shippingAddress.postcode}<br>
      ${data.shippingAddress.country}
    </p>
  </div>

  ${data.notes ? `
  <h3 style="border-bottom: 2px solid #059669; padding-bottom: 10px;">Order Notes</h3>
  <div style="background-color: #fef3c7; border-radius: 8px; padding: 15px; margin-bottom: 30px;">
    <p style="margin: 0;">${data.notes}</p>
  </div>
  ` : ''}

  <h3 style="border-bottom: 2px solid #059669; padding-bottom: 10px;">What Happens Next?</h3>
  <ol style="color: #4b5563; padding-left: 20px;">
    <li style="margin-bottom: 10px;">Our team will review and prepare your order</li>
    <li style="margin-bottom: 10px;">You'll receive a shipping notification with tracking details once dispatched</li>
    <li style="margin-bottom: 10px;">Delivery typically takes 3-5 working days</li>
  </ol>

  <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 14px;">
    <p>If you have any questions, please contact us at:<br>
    <a href="mailto:info@radiantenergysystems.co.uk" style="color: #059669;">info@radiantenergysystems.co.uk</a></p>
    <p style="margin-top: 20px;">&copy; ${new Date().getFullYear()} Radiant Energy Systems. All rights reserved.</p>
  </div>
</body>
</html>
  `;
}

function generateCustomerEmailText(data: OrderEmailData): string {
  const itemsList = data.items
    .map((item) => `- ${item.product_name} (${item.product_part_no}) x${item.quantity} - ${formatCurrency(item.total_price)}`)
    .join('\n');

  return `
RADIANT ENERGY SYSTEMS - ORDER CONFIRMATION
============================================

Thank you for your order!

Your order ${data.orderNumber} has been confirmed and is being processed.

ORDER DETAILS
-------------
${itemsList}

Subtotal: ${formatCurrency(data.subtotal)}
VAT (20%): ${formatCurrency(data.vat)}
Total: ${formatCurrency(data.total)}

SHIPPING ADDRESS
----------------
${data.shippingAddress.first_name} ${data.shippingAddress.last_name}
${data.shippingAddress.company ? data.shippingAddress.company + '\n' : ''}${data.shippingAddress.address_line_1}
${data.shippingAddress.address_line_2 ? data.shippingAddress.address_line_2 + '\n' : ''}${data.shippingAddress.city}
${data.shippingAddress.postcode}
${data.shippingAddress.country}

${data.notes ? `ORDER NOTES\n-----------\n${data.notes}\n` : ''}
WHAT HAPPENS NEXT?
------------------
1. Our team will review and prepare your order
2. You'll receive a shipping notification with tracking details once dispatched
3. Delivery typically takes 3-5 working days

If you have any questions, please contact us at: info@radiantenergysystems.co.uk

© ${new Date().getFullYear()} Radiant Energy Systems. All rights reserved.
  `.trim();
}

function generateAdminEmailHtml(data: OrderEmailData): string {
  const itemsHtml = data.items
    .map(
      (item) => `
      <tr>
        <td style="padding: 8px; border: 1px solid #e5e7eb;">${item.product_name}</td>
        <td style="padding: 8px; border: 1px solid #e5e7eb;">${item.product_part_no}</td>
        <td style="padding: 8px; border: 1px solid #e5e7eb; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border: 1px solid #e5e7eb; text-align: right;">${formatCurrency(item.total_price)}</td>
      </tr>
    `
    )
    .join('');

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Order Received</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.5; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #059669; color: white; padding: 15px; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 20px;">🎉 New Order Received!</h1>
  </div>

  <div style="background-color: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
    <table style="width: 100%; margin-bottom: 20px;">
      <tr>
        <td><strong>Order Number:</strong></td>
        <td>${data.orderNumber}</td>
      </tr>
      <tr>
        <td><strong>Customer:</strong></td>
        <td>${data.customerName}</td>
      </tr>
      <tr>
        <td><strong>Email:</strong></td>
        <td><a href="mailto:${data.customerEmail}">${data.customerEmail}</a></td>
      </tr>
      <tr>
        <td><strong>Phone:</strong></td>
        <td>${data.shippingAddress.phone || 'N/A'}</td>
      </tr>
      <tr>
        <td><strong>Total:</strong></td>
        <td style="font-size: 18px; color: #059669; font-weight: bold;">${formatCurrency(data.total)}</td>
      </tr>
    </table>

    <h3 style="margin-top: 0;">Items Ordered</h3>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
      <thead>
        <tr style="background-color: #e5e7eb;">
          <th style="padding: 8px; border: 1px solid #e5e7eb; text-align: left;">Product</th>
          <th style="padding: 8px; border: 1px solid #e5e7eb; text-align: left;">Part No</th>
          <th style="padding: 8px; border: 1px solid #e5e7eb; text-align: center;">Qty</th>
          <th style="padding: 8px; border: 1px solid #e5e7eb; text-align: right;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${itemsHtml}
      </tbody>
    </table>

    <h3>Shipping Address</h3>
    <p style="background-color: white; padding: 10px; border-radius: 4px; margin: 0;">
      ${data.shippingAddress.first_name} ${data.shippingAddress.last_name}<br>
      ${data.shippingAddress.company ? `${data.shippingAddress.company}<br>` : ''}
      ${data.shippingAddress.address_line_1}<br>
      ${data.shippingAddress.address_line_2 ? `${data.shippingAddress.address_line_2}<br>` : ''}
      ${data.shippingAddress.city}, ${data.shippingAddress.postcode}<br>
      ${data.shippingAddress.country}
    </p>

    ${data.notes ? `
    <h3>Customer Notes</h3>
    <p style="background-color: #fef3c7; padding: 10px; border-radius: 4px; margin: 0;">${data.notes}</p>
    ` : ''}
  </div>
</body>
</html>
  `;
}

function generateAdminEmailText(data: OrderEmailData): string {
  const itemsList = data.items
    .map((item) => `- ${item.product_name} (${item.product_part_no}) x${item.quantity} - ${formatCurrency(item.total_price)}`)
    .join('\n');

  return `
NEW ORDER RECEIVED!
===================

Order Number: ${data.orderNumber}
Customer: ${data.customerName}
Email: ${data.customerEmail}
Phone: ${data.shippingAddress.phone || 'N/A'}
Total: ${formatCurrency(data.total)}

ITEMS ORDERED
-------------
${itemsList}

SHIPPING ADDRESS
----------------
${data.shippingAddress.first_name} ${data.shippingAddress.last_name}
${data.shippingAddress.company ? data.shippingAddress.company + '\n' : ''}${data.shippingAddress.address_line_1}
${data.shippingAddress.address_line_2 ? data.shippingAddress.address_line_2 + '\n' : ''}${data.shippingAddress.city}, ${data.shippingAddress.postcode}
${data.shippingAddress.country}

${data.notes ? `CUSTOMER NOTES\n--------------\n${data.notes}` : ''}
  `.trim();
}

async function sendEmail(options: {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<{ success: boolean; error?: string }> {
  if (!RESEND_API_KEY) {
    console.log('[Email] RESEND_API_KEY not set, logging email instead:');
    console.log(`To: ${options.to}`);
    console.log(`Subject: ${options.subject}`);
    console.log(`Body:\n${options.text}`);
    return { success: true };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
        reply_to: options.replyTo,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('[Email] Failed to send:', errorData);
      return { success: false, error: JSON.stringify(errorData) };
    }

    return { success: true };
  } catch (error) {
    console.error('[Email] Error sending email:', error);
    return { success: false, error: String(error) };
  }
}

export async function sendOrderConfirmationEmail(data: OrderEmailData): Promise<{ success: boolean; error?: string }> {
  return sendEmail({
    to: data.customerEmail,
    subject: `Order Confirmation - ${data.orderNumber} | Radiant Energy Systems`,
    html: generateCustomerEmailHtml(data),
    text: generateCustomerEmailText(data),
  });
}

export async function sendAdminOrderNotification(data: OrderEmailData): Promise<{ success: boolean; error?: string }> {
  return sendEmail({
    to: ADMIN_EMAIL,
    subject: `[New Order] ${data.orderNumber} - ${formatCurrency(data.total)} - ${data.customerName}`,
    html: generateAdminEmailHtml(data),
    text: generateAdminEmailText(data),
    replyTo: data.customerEmail,
  });
}

export async function sendOrderEmails(data: OrderEmailData): Promise<void> {
  const [customerResult, adminResult] = await Promise.all([
    sendOrderConfirmationEmail(data),
    sendAdminOrderNotification(data),
  ]);

  if (!customerResult.success) {
    console.error(`[Email] Failed to send customer confirmation for ${data.orderNumber}:`, customerResult.error);
  } else {
    console.log(`[Email] Customer confirmation sent for ${data.orderNumber}`);
  }

  if (!adminResult.success) {
    console.error(`[Email] Failed to send admin notification for ${data.orderNumber}:`, adminResult.error);
  } else {
    console.log(`[Email] Admin notification sent for ${data.orderNumber}`);
  }
}

export type { OrderEmailData, OrderItem, ShippingAddress };
