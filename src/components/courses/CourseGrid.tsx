import { Course } from '@/types/course';
import { CourseCard } from './CourseCard';

interface CourseGridProps {
  courses: Course[];
}

export function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="text-center py-20 text-neutral-400">
        <p className="text-lg font-medium mb-2">해당하는 강의가 없습니다.</p>
        <p className="text-sm">다른 카테고리나 검색어를 시도해 보세요.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
