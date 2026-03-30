export type CourseCategory =
  | '의료기기'
  | '보험심사'
  | '임상연구'
  | '의료행정'
  | '헬스케어IT'
  | '창업/프리랜서';

export type CourseLevel = '입문' | '초급' | '중급' | '고급';

export interface Instructor {
  id: string;
  name: string;
  title: string;
  profileImageUrl: string;
  bio: string;
  experienceYears: number;
}

export interface CurriculumLesson {
  id: string;
  title: string;
  durationMinutes: number;
  isFreePreview: boolean;
}

export interface CurriculumSection {
  id: string;
  title: string;
  lessons: CurriculumLesson[];
}

export interface CourseReview {
  id: string;
  authorName: string;
  authorBackground: string;
  rating: number;
  content: string;
  createdAt: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: CourseCategory;
  level: CourseLevel;
  thumbnailUrl: string;
  previewVideoUrl?: string;
  instructor: Instructor;
  curriculum: CurriculumSection[];
  reviews: CourseReview[];
  price: number;
  discountedPrice?: number;
  totalStudents: number;
  totalDurationHours: number;
  totalLessons: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  isFeatured: boolean;
  isNew: boolean;
  publishedAt: string;
  learningOutcomes: string[];
  requirements: string[];
}
