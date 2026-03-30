'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Course } from '@/types/course';
import { formatPrice, getDiscountRate } from '@/lib/utils';

interface CoursePricingBoxProps {
  course: Course;
}

export function CoursePricingBox({ course }: CoursePricingBoxProps) {
  const router = useRouter();
  const discountRate = course.discountedPrice
    ? getDiscountRate(course.price, course.discountedPrice)
    : 0;
  const finalPrice = course.discountedPrice ?? course.price;

  return (
    <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden"
      style={{ boxShadow: '0 4px 16px 0 rgba(0,0,0,0.08)' }}
    >
      {/* Thumbnail (desktop only) */}
      <div className="hidden lg:block relative aspect-video">
        <Image src={course.thumbnailUrl} alt={course.title} fill className="object-cover" />
      </div>

      <div className="p-6">
        {/* Price */}
        <div className="mb-5">
          {course.discountedPrice ? (
            <>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-3xl font-bold text-neutral-900">
                  {formatPrice(course.discountedPrice)}
                </span>
                <span className="bg-accent-100 text-accent-600 text-sm font-bold px-2 py-0.5 rounded-full">
                  {discountRate}% 할인
                </span>
              </div>
              <div className="text-sm text-neutral-400 line-through">
                정가 {formatPrice(course.price)}
              </div>
            </>
          ) : (
            <span className="text-3xl font-bold text-neutral-900">{formatPrice(course.price)}</span>
          )}
        </div>

        {/* Enroll button */}
        <button
          onClick={() => router.push(`/checkout?courseId=${course.id}`)}
          className="w-full bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 rounded-xl text-base transition-colors mb-3"
        >
          지금 수강 신청하기
        </button>

        <p className="text-center text-xs text-neutral-400 mb-5">30일 환불 보장 · 언제든지 취소 가능</p>

        {/* Includes */}
        <div className="space-y-2.5">
          <h4 className="font-semibold text-sm text-neutral-900 mb-1">이 강의에 포함된 것</h4>
          {[
            `${course.totalDurationHours}시간 분량의 강의`,
            `${course.totalLessons}개 강의`,
            '평생 소장 가능',
            '모바일·PC 수강 가능',
            '수료증 발급',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-neutral-600">
              <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
