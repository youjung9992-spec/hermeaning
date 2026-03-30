import { HeroSection } from '@/components/home/HeroSection';
import { StatsSection } from '@/components/home/StatsSection';
import { FeaturedCourses } from '@/components/home/FeaturedCourses';
import { Testimonials } from '@/components/home/Testimonials';
import { CTASection } from '@/components/home/CTASection';
import { getFeaturedCourses } from '@/data/courses';

export default function HomePage() {
  const featuredCourses = getFeaturedCourses();
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedCourses courses={featuredCourses} />
      <Testimonials />
      <CTASection />
    </>
  );
}
