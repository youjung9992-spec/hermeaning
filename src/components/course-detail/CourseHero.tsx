import Image from 'next/image';
import { Course } from '@/types/course';
import { Badge } from '@/components/ui/Badge';
import { formatRating } from '@/lib/utils';

interface CourseHeroProps {
  course: Course;
}

export function CourseHero({ course }: CourseHeroProps) {
  return (
    <div>
      {/* Thumbnail (mobile only — on desktop shown in sidebar pricing box) */}
      <div className="lg:hidden relative aspect-video rounded-2xl overflow-hidden mb-6">
        <Image src={course.thumbnailUrl} alt={course.title} fill className="object-cover" />
      </div>

      <div className="flex gap-2 mb-3">
        <Badge variant="primary">{course.category}</Badge>
        <Badge variant="neutral">{course.level}</Badge>
        {course.isNew && <Badge variant="accent">NEW</Badge>}
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-3 leading-tight">
        {course.title}
      </h1>

      <p className="text-neutral-600 text-base mb-5 leading-relaxed">{course.shortDescription}</p>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500 mb-5">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="font-semibold text-neutral-800">{formatRating(course.rating)}</span>
          <span>({course.reviewCount.toLocaleString()}개 후기)</span>
        </span>
        <span>수강생 {course.totalStudents.toLocaleString()}명</span>
        <span>{course.totalDurationHours}시간 · {course.totalLessons}개 강의</span>
      </div>

      {/* Learning outcomes */}
      <div className="bg-primary-50 rounded-2xl p-6 border border-primary-100">
        <h2 className="font-bold text-neutral-900 mb-4">이 강의를 들으면</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {course.learningOutcomes.map((outcome, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-neutral-700">
              <svg className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {outcome}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
