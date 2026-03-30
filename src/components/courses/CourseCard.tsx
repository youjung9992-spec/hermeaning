import Link from 'next/link';
import Image from 'next/image';
import { Course } from '@/types/course';
import { formatPrice, formatRating, getDiscountRate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const discountRate =
    course.discountedPrice
      ? getDiscountRate(course.price, course.discountedPrice)
      : 0;

  return (
    <Link href={`/courses/${course.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden border border-neutral-200 hover:border-primary-300 transition-all duration-200 hover:-translate-y-1"
        style={{ boxShadow: '0 2px 8px 0 rgba(0,0,0,0.06)' }}
      >
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={course.thumbnailUrl}
            alt={course.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-primary-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              {course.category}
            </span>
          </div>
          {/* NEW badge */}
          {course.isNew && (
            <div className="absolute top-3 right-3">
              <span className="bg-accent-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                NEW
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="mb-1">
            <Badge variant="neutral">{course.level}</Badge>
          </div>
          <h3 className="font-bold text-neutral-900 text-base leading-snug mb-1 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {course.title}
          </h3>
          <p className="text-sm text-neutral-500 mb-3 line-clamp-2">{course.shortDescription}</p>

          {/* Instructor + rating */}
          <div className="flex items-center justify-between text-xs text-neutral-500 mb-3">
            <span>{course.instructor.name}</span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-semibold text-neutral-700">{formatRating(course.rating)}</span>
              <span>({course.reviewCount.toLocaleString()})</span>
            </span>
          </div>

          {/* Duration */}
          <div className="text-xs text-neutral-400 mb-4">
            {course.totalDurationHours}시간 · {course.totalLessons}개 강의 · 수강생 {course.totalStudents.toLocaleString()}명
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 pt-3 border-t border-neutral-100">
            {course.discountedPrice ? (
              <>
                <span className="font-bold text-neutral-900 text-base">
                  {formatPrice(course.discountedPrice)}
                </span>
                <span className="text-sm text-neutral-400 line-through">
                  {formatPrice(course.price)}
                </span>
                <span className="text-xs font-bold text-accent-600">
                  {discountRate}% 할인
                </span>
              </>
            ) : (
              <span className="font-bold text-neutral-900 text-base">
                {formatPrice(course.price)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
