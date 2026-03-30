import Link from 'next/link';
import { Course } from '@/types/course';
import { CourseCard } from '@/components/courses/CourseCard';

interface FeaturedCoursesProps {
  courses: Course[];
}

export function FeaturedCourses({ courses }: FeaturedCoursesProps) {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-2">인기 강의</h2>
            <p className="text-neutral-500">탈임상 간호사들이 가장 많이 선택한 강의</p>
          </div>
          <Link
            href="/courses"
            className="hidden sm:flex items-center gap-1 text-primary-600 font-semibold text-sm hover:underline"
          >
            전체 강의 보기
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-primary-600 font-semibold text-sm hover:underline"
          >
            전체 강의 보기 →
          </Link>
        </div>
      </div>
    </section>
  );
}
