import Image from 'next/image';
import { Course } from '@/types/course';
import { formatPrice } from '@/lib/utils';

interface OrderSummaryProps {
  course: Course;
  amount: number;
  orderId: string;
}

export function OrderSummary({ course, amount, orderId }: OrderSummaryProps) {
  return (
    <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200">
      <h3 className="font-bold text-neutral-900 mb-4">주문 요약</h3>

      {/* Course info */}
      <div className="flex gap-3 mb-5">
        <div className="relative w-20 h-14 rounded-lg overflow-hidden flex-shrink-0">
          <Image src={course.thumbnailUrl} alt={course.title} fill className="object-cover" />
        </div>
        <div>
          <p className="text-sm font-semibold text-neutral-900 leading-snug line-clamp-2">
            {course.title}
          </p>
          <p className="text-xs text-neutral-400 mt-1">{course.instructor.name}</p>
        </div>
      </div>

      {/* Price breakdown */}
      <div className="border-t border-neutral-200 pt-4 space-y-2">
        {course.discountedPrice && (
          <>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">정가</span>
              <span className="text-neutral-400 line-through">{formatPrice(course.price)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">할인</span>
              <span className="text-accent-600 font-medium">
                -{formatPrice(course.price - course.discountedPrice)}
              </span>
            </div>
          </>
        )}
        <div className="flex justify-between font-bold text-base pt-2 border-t border-neutral-200">
          <span>총 결제금액</span>
          <span className="text-primary-600">{formatPrice(amount)}</span>
        </div>
      </div>

      {/* Trust signals */}
      <div className="mt-5 space-y-1.5 text-xs text-neutral-500">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          30일 환불 보장
        </div>
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          평생 소장 가능
        </div>
      </div>
    </div>
  );
}
