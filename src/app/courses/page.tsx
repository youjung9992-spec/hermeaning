import { Suspense } from 'react';
import { COURSES } from '@/data/courses';
import { CourseGrid } from '@/components/courses/CourseGrid';
import { CourseFilter } from '@/components/courses/CourseFilter';

interface CoursesPageProps {
  searchParams: Promise<{ category?: string; level?: string }>;
}

export const metadata = {
  title: '전체 강의',
  description: '탈임상을 꿈꾸는 간호사를 위한 커리어 전환 전문 강의',
};

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const params = await searchParams;
  let filtered = COURSES;

  if (params.category) {
    filtered = filtered.filter((c) => c.category === params.category);
  }
  if (params.level) {
    filtered = filtered.filter((c) => c.level === params.level);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-neutral-900 mb-2">전체 강의</h1>
      <p className="text-neutral-500 mb-8">탈임상을 꿈꾸는 간호사를 위한 커리어 전환 전문 강의</p>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filter sidebar */}
        <aside className="w-full lg:w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-neutral-200 p-5">
            <Suspense fallback={<div className="text-sm text-neutral-400">로딩 중...</div>}>
              <CourseFilter />
            </Suspense>
          </div>
        </aside>

        {/* Course grid */}
        <div className="flex-1">
          <p className="text-sm text-neutral-500 mb-5">총 {filtered.length}개 강의</p>
          <CourseGrid courses={filtered} />
        </div>
      </div>
    </div>
  );
}
