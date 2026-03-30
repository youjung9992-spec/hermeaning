import { redirect } from 'next/navigation';
import type { TossPaymentConfirmResponse } from '@/types/payment';

interface SuccessPageProps {
  searchParams: Promise<{
    paymentKey: string;
    orderId: string;
    amount: string;
  }>;
}

async function confirmPayment(
  paymentKey: string,
  orderId: string,
  amount: string
): Promise<TossPaymentConfirmResponse> {
  const secretKey = process.env.TOSS_SECRET_KEY!;
  const encoded = Buffer.from(`${secretKey}:`).toString('base64');

  const res = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${encoded}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ paymentKey, orderId, amount: Number(amount) }),
    cache: 'no-store',
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(`${err.code}|${err.message}`);
  }

  return res.json();
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-neutral-500">{label}</span>
      <span className="text-neutral-900 font-medium">{value}</span>
    </div>
  );
}

export default async function PaymentSuccessPage({ searchParams }: SuccessPageProps) {
  const { paymentKey, orderId, amount } = await searchParams;

  let payment: TossPaymentConfirmResponse;
  try {
    payment = await confirmPayment(paymentKey, orderId, amount);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : '|알 수 없는 오류';
    const [code, message] = msg.split('|');
    redirect(
      `/payment/fail?code=${encodeURIComponent(code ?? 'ERROR')}&message=${encodeURIComponent(message ?? '결제 확인에 실패했습니다.')}`
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      {/* Success icon */}
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="text-2xl font-bold text-neutral-900 mb-2">결제가 완료되었습니다!</h1>
      <p className="text-neutral-500 mb-8">강의 수강이 시작됩니다. 아래에서 결제 내역을 확인하세요.</p>

      <div className="bg-neutral-50 rounded-2xl p-6 text-left space-y-3 mb-8 border border-neutral-200">
        <DetailRow label="주문명" value={payment!.orderName} />
        <DetailRow
          label="결제금액"
          value={`${payment!.totalAmount.toLocaleString('ko-KR')}원`}
        />
        <DetailRow label="결제수단" value={payment!.method} />
        <DetailRow
          label="결제일시"
          value={new Date(payment!.approvedAt).toLocaleString('ko-KR')}
        />
        <div className="flex justify-between text-sm pt-2 border-t border-neutral-200">
          <span className="text-neutral-500">주문번호</span>
          <span className="text-neutral-600 font-mono text-xs break-all text-right max-w-48">
            {payment!.orderId}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="/courses"
          className="inline-block bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 px-8 rounded-xl transition-colors"
        >
          다른 강의 보러가기
        </a>
        {payment!.receipt?.url && (
          <a
            href={payment!.receipt.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-2 border-neutral-300 text-neutral-600 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-xl transition-colors"
          >
            영수증 확인
          </a>
        )}
      </div>
    </div>
  );
}
