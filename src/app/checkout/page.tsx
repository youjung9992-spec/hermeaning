'use client';

import { useEffect, useRef, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  loadPaymentWidget,
  PaymentWidgetInstance,
  ANONYMOUS,
} from '@tosspayments/payment-widget-sdk';
import { useQuery } from '@tanstack/react-query';
import { nanoid } from 'nanoid';
import { getCourseById } from '@/data/courses';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { formatPrice } from '@/lib/utils';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

const CLIENT_KEY = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY!;

function CheckoutContent() {
  const searchParams = useSearchParams();
  const courseId = searchParams.get('courseId') ?? '';
  const course = getCourseById(courseId);

  const customerKey = useRef(ANONYMOUS);
  const orderId = useRef(nanoid());

  const { data: paymentWidget } = useQuery({
    queryKey: ['payment-widget', CLIENT_KEY],
    queryFn: () => loadPaymentWidget(CLIENT_KEY, customerKey.current),
  });

  const paymentMethodsWidgetRef = useRef<ReturnType<PaymentWidgetInstance['renderPaymentMethods']> | null>(null);
  const [ready, setReady] = useState(false);

  const amount = course?.discountedPrice ?? course?.price ?? 0;
  const orderName = course?.title ?? '강의 수강권';

  useEffect(() => {
    if (!paymentWidget || !course) return;

    const paymentMethodsWidget = paymentWidget.renderPaymentMethods(
      '#payment-widget',
      { value: amount },
      { variantKey: 'DEFAULT' }
    );

    paymentWidget.renderAgreement('#agreement', { variantKey: 'AGREEMENT' });

    paymentMethodsWidget.on('ready', () => {
      paymentMethodsWidgetRef.current = paymentMethodsWidget;
      setReady(true);
    });
  }, [paymentWidget, course, amount]);

  if (!course) {
    return (
      <div className="text-center py-24">
        <p className="text-neutral-500">강의 정보를 찾을 수 없습니다.</p>
        <a href="/courses" className="mt-4 inline-block text-primary-600 font-semibold hover:underline">
          강의 목록으로 돌아가기
        </a>
      </div>
    );
  }

  async function handlePayment() {
    try {
      await paymentWidget?.requestPayment({
        orderId: orderId.current,
        orderName,
        customerName: '',
        customerEmail: '',
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
      });
    } catch (error) {
      console.error('결제 오류:', error);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold text-neutral-900 mb-8">결제하기</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Payment widget: 3/5 */}
        <div className="lg:col-span-3">
          <h2 className="font-semibold text-neutral-900 mb-4">결제 수단 선택</h2>
          {!ready && <LoadingSpinner className="py-12" />}
          <div id="payment-widget" className="w-full" />
          <div id="agreement" className="w-full mt-2" />
          <button
            disabled={!ready}
            onClick={handlePayment}
            className="mt-6 w-full bg-accent-500 hover:bg-accent-600 disabled:bg-neutral-300 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors"
          >
            {formatPrice(amount)} 결제하기
          </button>
        </div>

        {/* Order summary: 2/5 */}
        <div className="lg:col-span-2">
          <OrderSummary course={course} amount={amount} orderId={orderId.current} />
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<LoadingSpinner className="py-24" />}>
      <CheckoutContent />
    </Suspense>
  );
}
