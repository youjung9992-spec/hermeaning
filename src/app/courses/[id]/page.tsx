import { notFound } from 'next/navigation';
import { getCourseById, COURSES } from '@/data/courses';
import { CourseHero } from '@/components/course-detail/CourseHero';
import { CurriculumSection } from '@/components/course-detail/CurriculumSection';
import { InstructorCard } from '@/components/course-detail/InstructorCard';
import { CoursePricingBox } from '@/components/course-detail/CoursePricingBox';
import { CourseReviews } from '@/components/course-detail/CourseReviews';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return COURSES.map((course) => ({ id: course.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = getCourseById(id);
  if (!course) return {};
  return {
    title: course.title,
    description: course.shortDescription,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = getCourseById(id);
  if (!course) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-12">
          <CourseHero course={course} />
          <CurriculumSection sections={course.curriculum} />
          <InstructorCard instructor={course.instructor} />
          <CourseReviews reviews={course.reviews} rating={course.rating} />
        </div>

        {/* Sticky pricing sidebar */}
        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <CoursePricingBox course={course} />
          </div>

          {/* Mobile bottom CTA */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-4 z-40">
            <CoursePricingBox course={course} />
          </div>
        </aside>
      </div>
    </div>
  );
}
