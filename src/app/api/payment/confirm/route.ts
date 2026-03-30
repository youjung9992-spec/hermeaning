import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { paymentKey, orderId, amount } = await request.json();

  const secretKey = process.env.TOSS_SECRET_KEY!;
  const encoded = Buffer.from(`${secretKey}:`).toString('base64');

  const tossResponse = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${encoded}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ paymentKey, orderId, amount }),
    cache: 'no-store',
  });

  const data = await tossResponse.json();

  if (!tossResponse.ok) {
    return NextResponse.json(data, { status: tossResponse.status });
  }

  return NextResponse.json(data);
}
