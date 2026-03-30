export const SITE_NAME = '허미닝';
export const SITE_DESCRIPTION = '탈임상 간호사를 위한 커리어 전환 강의 플랫폼';

export const COURSE_CATEGORIES = [
  '의료기기',
  '보험심사',
  '임상연구',
  '의료행정',
  '헬스케어IT',
  '창업/프리랜서',
] as const;

export const COURSE_LEVELS = ['입문', '초급', '중급', '고급'] as const;

export const NAV_LINKS = [
  { href: '/courses', label: '전체 강의' },
  { href: '/courses?category=의료기기', label: '의료기기' },
  { href: '/courses?category=보험심사', label: '보험심사' },
  { href: '/courses?category=임상연구', label: '임상연구' },
] as const;
