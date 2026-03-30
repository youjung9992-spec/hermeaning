import { Course } from '@/types/course';

export const COURSES: Course[] = [
  {
    id: 'course-001',
    slug: 'medical-device-sales-basics',
    title: '의료기기 영업 입문: 간호사에서 영업 전문가로',
    shortDescription: '임상 경험을 무기로, 의료기기 업계 취업의 모든 것을 알려드립니다.',
    fullDescription: `간호사로서 쌓은 임상 지식과 의료 현장 경험은 의료기기 영업 분야에서 매우 강력한 무기입니다. 이 강의에서는 의료기기 영업의 기초부터 실전 노하우까지, 간호사 출신이 빠르게 적응할 수 있는 방법을 체계적으로 알려드립니다.

의료기기 산업의 구조, 주요 기업 분석, 효과적인 지원 전략, 면접 준비까지 탈임상을 꿈꾸는 간호사라면 반드시 알아야 할 핵심 내용을 담았습니다.`,
    category: '의료기기',
    level: '입문',
    thumbnailUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=340&fit=crop',
    instructor: {
      id: 'inst-001',
      name: '김지연',
      title: '전 삼성서울병원 간호사 · 현 메드트로닉 영업 매니저',
      profileImageUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
      bio: '7년간 ICU, 응급실에서 근무한 뒤 의료기기 영업으로 전환했습니다. 현재 글로벌 의료기기 기업에서 시니어 영업 매니저로 활동하며, 간호사 출신 탈임상 멘토링을 5년째 이어오고 있습니다.',
      experienceYears: 7,
    },
    curriculum: [
      {
        id: 'sec-001-1',
        title: '의료기기 산업 이해',
        lessons: [
          { id: 'les-001-1-1', title: '의료기기 산업의 구조와 규모', durationMinutes: 18, isFreePreview: true },
          { id: 'les-001-1-2', title: '주요 의료기기 기업 분석 (국내/해외)', durationMinutes: 22, isFreePreview: false },
          { id: 'les-001-1-3', title: '의료기기 분류와 규제 기본', durationMinutes: 15, isFreePreview: false },
        ],
      },
      {
        id: 'sec-001-2',
        title: '간호사 강점 활용하기',
        lessons: [
          { id: 'les-001-2-1', title: '임상 경험을 영업 무기로 만드는 법', durationMinutes: 25, isFreePreview: false },
          { id: 'les-001-2-2', title: '의료진과의 소통: 간호사만의 경쟁력', durationMinutes: 20, isFreePreview: false },
        ],
      },
      {
        id: 'sec-001-3',
        title: '취업 전략 실전편',
        lessons: [
          { id: 'les-001-3-1', title: '이력서·자기소개서 작성법 (탈임상 특화)', durationMinutes: 30, isFreePreview: false },
          { id: 'les-001-3-2', title: '면접 준비: 자주 나오는 질문과 답변', durationMinutes: 28, isFreePreview: false },
          { id: 'les-001-3-3', title: '연봉 협상 전략', durationMinutes: 18, isFreePreview: false },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-001-1',
        authorName: '박소현',
        authorBackground: '내과 병동 4년 경력',
        rating: 5,
        content: '강의 듣고 3개월 만에 의료기기 회사로 이직했어요! 현실적인 조언이 많아서 정말 도움됐습니다.',
        createdAt: '2025-11-15',
      },
      {
        id: 'rev-001-2',
        authorName: '이민정',
        authorBackground: 'ICU 6년 경력',
        rating: 5,
        content: '막연하게만 생각했던 탈임상이 구체적인 계획으로 바뀌었어요. 강사님이 실제 경험을 바탕으로 알려주셔서 신뢰가 갔습니다.',
        createdAt: '2025-10-22',
      },
    ],
    price: 198000,
    discountedPrice: 149000,
    totalStudents: 842,
    totalDurationHours: 3,
    totalLessons: 8,
    rating: 4.9,
    reviewCount: 127,
    tags: ['의료기기', '영업', '취업', '탈임상', '커리어 전환'],
    isFeatured: true,
    isNew: false,
    publishedAt: '2025-03-01',
    learningOutcomes: [
      '의료기기 산업의 전체 구조와 주요 기업을 파악할 수 있다',
      '간호사 임상 경험을 영업 강점으로 어필하는 방법을 알 수 있다',
      '의료기기 영업 이력서·자기소개서를 직접 작성할 수 있다',
      '면접에서 자주 나오는 질문에 자신있게 답변할 수 있다',
    ],
    requirements: [
      '간호사 면허 소지자 또는 간호학과 재학생',
      '탈임상에 대한 기본적인 관심과 의지',
    ],
  },
  {
    id: 'course-002',
    slug: 'insurance-review-fundamentals',
    title: '보험심사 완전정복: 진료비 심사의 모든 것',
    shortDescription: '병원 보험심사부터 건강보험심사평가원까지, 체계적인 커리어 전환 가이드.',
    fullDescription: `보험심사는 임상 지식을 그대로 활용할 수 있는 대표적인 탈임상 분야입니다. 이 강의에서는 진료비 심사의 원리부터 심사평가원 취업 준비, 병원 내 보험심사팀 업무까지 상세히 안내합니다.

실제 심사 사례 분석과 함께 심사청구 오류 유형, EDI 청구 방법, 심사 조정 대응 방법을 배우며, 보험심사 실무자로 즉시 적용 가능한 역량을 키웁니다.`,
    category: '보험심사',
    level: '초급',
    thumbnailUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=340&fit=crop',
    instructor: {
      id: 'inst-002',
      name: '정수빈',
      title: '전 아산병원 간호사 · 현 건강보험심사평가원 심사위원',
      profileImageUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
      bio: '10년간 종합병원 내과계 병동에서 근무 후 건강보험심사평가원으로 이직했습니다. 현재 심사위원으로 활동하며 병원 보험심사팀 컨설팅도 병행하고 있습니다.',
      experienceYears: 10,
    },
    curriculum: [
      {
        id: 'sec-002-1',
        title: '건강보험 체계 이해',
        lessons: [
          { id: 'les-002-1-1', title: '한국 건강보험 체계와 심사 구조', durationMinutes: 20, isFreePreview: true },
          { id: 'les-002-1-2', title: '진료비 청구와 심사 프로세스', durationMinutes: 25, isFreePreview: false },
          { id: 'les-002-1-3', title: '주요 심사 기준 및 급여 기준 이해', durationMinutes: 30, isFreePreview: false },
        ],
      },
      {
        id: 'sec-002-2',
        title: '실무 심사 기술',
        lessons: [
          { id: 'les-002-2-1', title: 'EDI 청구 실습', durationMinutes: 35, isFreePreview: false },
          { id: 'les-002-2-2', title: '심사조정 유형과 대응 방법', durationMinutes: 28, isFreePreview: false },
          { id: 'les-002-2-3', title: '이의신청 작성 실전', durationMinutes: 22, isFreePreview: false },
        ],
      },
      {
        id: 'sec-002-3',
        title: '취업 전략',
        lessons: [
          { id: 'les-002-3-1', title: '심사평가원 채용 준비 완벽 가이드', durationMinutes: 40, isFreePreview: false },
          { id: 'les-002-3-2', title: '병원 보험심사팀 취업 전략', durationMinutes: 25, isFreePreview: false },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-002-1',
        authorName: '최유진',
        authorBackground: '외과 병동 5년 경력',
        rating: 5,
        content: '보험심사가 이렇게 체계적으로 정리된 강의는 처음이에요. 심사평가원 필기 합격했습니다!',
        createdAt: '2025-12-01',
      },
    ],
    price: 228000,
    discountedPrice: 178000,
    totalStudents: 563,
    totalDurationHours: 4,
    totalLessons: 9,
    rating: 4.8,
    reviewCount: 89,
    tags: ['보험심사', '심사평가원', '진료비', '탈임상'],
    isFeatured: true,
    isNew: false,
    publishedAt: '2025-05-01',
    learningOutcomes: [
      '건강보험 심사 체계를 완전히 이해할 수 있다',
      'EDI 청구 방법을 실습을 통해 익힐 수 있다',
      '심사조정 유형을 분류하고 대응할 수 있다',
      '건강보험심사평가원 취업 준비 계획을 세울 수 있다',
    ],
    requirements: [
      '간호사 또는 의료인 면허 소지자',
      '기본적인 진료비 청구 개념 이해 (없어도 수강 가능)',
    ],
  },
  {
    id: 'course-003',
    slug: 'clinical-research-coordinator',
    title: 'CRC 임상연구코디네이터 완전 가이드',
    shortDescription: '임상시험의 꽃, CRC로 전향하는 가장 빠른 방법을 알려드립니다.',
    fullDescription: `임상연구코디네이터(CRC)는 간호사가 가장 많이 선택하는 탈임상 직종 중 하나입니다. 환자와의 소통, 의무기록 이해, 프로토콜 준수 등 간호사의 역량이 직접적으로 요구되는 분야입니다.

이 강의에서는 CRC 직무의 모든 것부터 실제 임상시험 프로세스, GCP(임상시험 관리기준), CITI 교육 준비까지 CRC 취업에 필요한 모든 내용을 커버합니다.`,
    category: '임상연구',
    level: '입문',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=340&fit=crop',
    instructor: {
      id: 'inst-003',
      name: '한소희',
      title: '전 서울대병원 간호사 · 현 CRO 임상연구 시니어 매니저',
      profileImageUrl: 'https://randomuser.me/api/portraits/women/32.jpg',
      bio: '서울대병원 신경과 병동에서 6년 근무 후 CRO로 이직하여 현재는 글로벌 임상시험을 관리하는 시니어 매니저로 활동 중입니다. CRC 취업 스터디를 이끌며 수백 명의 간호사를 멘토링했습니다.',
      experienceYears: 6,
    },
    curriculum: [
      {
        id: 'sec-003-1',
        title: 'CRC 직무 이해',
        lessons: [
          { id: 'les-003-1-1', title: 'CRC란 무엇인가: 직무와 역할', durationMinutes: 20, isFreePreview: true },
          { id: 'les-003-1-2', title: '임상시험 프로세스 전체 흐름', durationMinutes: 25, isFreePreview: false },
          { id: 'les-003-1-3', title: 'CRO vs 병원 CRC 차이점', durationMinutes: 18, isFreePreview: false },
        ],
      },
      {
        id: 'sec-003-2',
        title: 'GCP와 규정 이해',
        lessons: [
          { id: 'les-003-2-1', title: 'GCP(임상시험 관리기준) 핵심 정리', durationMinutes: 30, isFreePreview: false },
          { id: 'les-003-2-2', title: 'IRB와 규제기관 이해', durationMinutes: 22, isFreePreview: false },
          { id: 'les-003-2-3', title: 'CITI 교육 준비 완벽 가이드', durationMinutes: 20, isFreePreview: false },
        ],
      },
      {
        id: 'sec-003-3',
        title: '취업 준비',
        lessons: [
          { id: 'les-003-3-1', title: 'CRC 이력서 작성 실전 (예시 포함)', durationMinutes: 35, isFreePreview: false },
          { id: 'les-003-3-2', title: '면접 질문 완벽 분석', durationMinutes: 30, isFreePreview: false },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-003-1',
        authorName: '윤지원',
        authorBackground: '신경과 병동 3년 경력',
        rating: 5,
        content: 'CRC에 대해 막연하게만 알고 있었는데, 이 강의 듣고 방향이 확실해졌어요. CRO 최종 합격했습니다!',
        createdAt: '2025-11-30',
      },
    ],
    price: 188000,
    discountedPrice: 148000,
    totalStudents: 721,
    totalDurationHours: 4,
    totalLessons: 9,
    rating: 4.9,
    reviewCount: 143,
    tags: ['CRC', '임상연구', '임상시험', 'GCP', '탈임상'],
    isFeatured: true,
    isNew: false,
    publishedAt: '2025-04-15',
    learningOutcomes: [
      'CRC 직무의 전체 업무를 이해하고 설명할 수 있다',
      '임상시험 프로세스를 단계별로 파악할 수 있다',
      'GCP 핵심 원칙을 숙지하고 CITI 교육에 대비할 수 있다',
      'CRC 취업용 이력서와 자기소개서를 완성할 수 있다',
    ],
    requirements: [
      '간호사 또는 의료 관련 학과 졸업자',
      '임상연구 분야 취업에 관심 있는 분',
    ],
  },
  {
    id: 'course-004',
    slug: 'healthcare-administration',
    title: '의료행정 전문가 과정: 원무·기획·QI 완전정복',
    shortDescription: '병원 내 비임상 부서로 이동하는 가장 현실적인 방법.',
    fullDescription: `모든 간호사가 병원 밖으로 나갈 필요는 없습니다. 원무팀, 기획팀, 질향상(QI)팀 등 병원 내 비임상 부서로 이동하는 것도 훌륭한 탈임상 방법입니다.

이 강의에서는 의료행정의 주요 직무인 원무행정, 의료기관 인증, 질향상(QI), 건강보험 청구관리 업무를 간호사 관점에서 이해하고, 병원 내부 공모 및 외부 채용에 지원하는 전략을 알려드립니다.`,
    category: '의료행정',
    level: '초급',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&h=340&fit=crop',
    instructor: {
      id: 'inst-004',
      name: '송미래',
      title: '전 연세대병원 간호사 · 현 대형병원 기획팀장',
      profileImageUrl: 'https://randomuser.me/api/portraits/women/55.jpg',
      bio: '8년간 병동 간호사로 근무 후 병원 기획팀으로 이동하여 현재는 팀장으로 재직 중입니다. 병원 경영, 의료기관 인증, JCI 인증 프로젝트를 다수 이끌었습니다.',
      experienceYears: 8,
    },
    curriculum: [
      {
        id: 'sec-004-1',
        title: '의료행정 직무 개요',
        lessons: [
          { id: 'les-004-1-1', title: '병원 내 비임상 부서 완벽 가이드', durationMinutes: 22, isFreePreview: true },
          { id: 'les-004-1-2', title: '원무행정 업무의 모든 것', durationMinutes: 28, isFreePreview: false },
        ],
      },
      {
        id: 'sec-004-2',
        title: '의료기관 인증과 QI',
        lessons: [
          { id: 'les-004-2-1', title: '의료기관 인증 프로세스 이해', durationMinutes: 30, isFreePreview: false },
          { id: 'les-004-2-2', title: 'QI(질향상) 활동 방법론', durationMinutes: 25, isFreePreview: false },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-004-1',
        authorName: '김미소',
        authorBackground: '정형외과 병동 6년 경력',
        rating: 4,
        content: '병원 기획팀으로 이직하는 데 큰 도움이 됐어요. 실용적인 내용이 많았습니다.',
        createdAt: '2025-10-10',
      },
    ],
    price: 168000,
    totalStudents: 389,
    totalDurationHours: 3,
    totalLessons: 6,
    rating: 4.7,
    reviewCount: 56,
    tags: ['의료행정', '원무', 'QI', '병원기획', '탈임상'],
    isFeatured: false,
    isNew: false,
    publishedAt: '2025-06-01',
    learningOutcomes: [
      '병원 내 주요 비임상 부서의 업무를 이해할 수 있다',
      '의료기관 인증 프로세스를 설명할 수 있다',
      'QI 활동 방법론을 실무에 적용할 수 있다',
    ],
    requirements: [
      '간호사 또는 병원 근무 경험자',
      '병원 내부 이동에 관심 있는 분',
    ],
  },
  {
    id: 'course-005',
    slug: 'healthcare-it-digital-health',
    title: '헬스케어 IT 입문: 디지털 헬스 산업으로 뛰어들기',
    shortDescription: '의료와 기술의 교차점, 헬스케어 IT 분야 취업의 모든 것.',
    fullDescription: `EMR 구현, 의료 AI, 디지털 헬스케어 스타트업이 빠르게 성장하면서 임상 지식을 가진 IT 인재에 대한 수요가 폭발적으로 증가하고 있습니다.

이 강의에서는 코딩 없이도 헬스케어 IT 분야에 진입하는 방법, EMR 컨설턴트, 의료 데이터 분석가, 헬스케어 서비스 기획자 등 다양한 커리어 옵션을 탐색합니다.`,
    category: '헬스케어IT',
    level: '입문',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=340&fit=crop',
    instructor: {
      id: 'inst-005',
      name: '이준혁',
      title: '전 서울성모병원 간호사 · 현 헬스케어 스타트업 CPO',
      profileImageUrl: 'https://randomuser.me/api/portraits/men/34.jpg',
      bio: '5년간 응급실 간호사로 근무 후 헬스케어 스타트업으로 이직하여 현재는 제품 총괄 임원(CPO)으로 재직 중입니다. 임상 지식과 기획 역량을 결합한 커리어 전환의 살아있는 사례입니다.',
      experienceYears: 5,
    },
    curriculum: [
      {
        id: 'sec-005-1',
        title: '헬스케어 IT 생태계',
        lessons: [
          { id: 'les-005-1-1', title: '디지털 헬스케어 산업 지도', durationMinutes: 20, isFreePreview: true },
          { id: 'les-005-1-2', title: 'EMR 시장과 주요 플레이어', durationMinutes: 22, isFreePreview: false },
          { id: 'les-005-1-3', title: '의료 AI와 데이터 활용', durationMinutes: 25, isFreePreview: false },
        ],
      },
      {
        id: 'sec-005-2',
        title: '커리어 전환 전략',
        lessons: [
          { id: 'les-005-2-1', title: 'EMR 컨설턴트 되는 법', durationMinutes: 28, isFreePreview: false },
          { id: 'les-005-2-2', title: '헬스케어 서비스 기획자 포트폴리오 만들기', durationMinutes: 35, isFreePreview: false },
          { id: 'les-005-2-3', title: '스타트업 취업 전략과 면접 준비', durationMinutes: 30, isFreePreview: false },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-005-1',
        authorName: '조현진',
        authorBackground: '응급실 4년 경력',
        rating: 5,
        content: 'IT쪽은 무조건 코딩을 해야 한다는 편견을 깼어요. 헬스케어 스타트업 기획자로 이직 성공!',
        createdAt: '2026-01-05',
      },
    ],
    price: 178000,
    discountedPrice: 138000,
    totalStudents: 456,
    totalDurationHours: 3.5,
    totalLessons: 6,
    rating: 4.8,
    reviewCount: 72,
    tags: ['헬스케어IT', '디지털헬스', 'EMR', '스타트업', '탈임상'],
    isFeatured: false,
    isNew: true,
    publishedAt: '2025-12-01',
    learningOutcomes: [
      '헬스케어 IT 산업의 구조와 주요 기업을 파악할 수 있다',
      '코딩 없이 진입 가능한 헬스케어 IT 직종을 탐색할 수 있다',
      'EMR 컨설턴트 또는 서비스 기획자로의 전환 계획을 세울 수 있다',
    ],
    requirements: [
      '간호사 또는 의료 현장 경험자',
      'IT 분야에 관심 있는 분 (비전공자 환영)',
    ],
  },
  {
    id: 'course-006',
    slug: 'freelance-nurse-entrepreneur',
    title: '간호사 창업·프리랜서 가이드: 나만의 사업 시작하기',
    shortDescription: '강의, 컨설팅, SNS 인플루언서까지 간호사 창업의 모든 가능성을 열어드립니다.',
    fullDescription: `더 이상 취업만이 답이 아닙니다. 간호사 출신 강사, 건강 컨설턴트, 의료 크리에이터, 위탁운영 등 다양한 형태의 창업과 프리랜서 활동으로 자유로운 커리어를 만드는 방법을 알려드립니다.

이 강의에서는 간호사 창업의 실제 사례, 강의 플랫폼 활용법, SNS 개인 브랜딩, 1인 사업자 세금 관리까지 실전에 바로 쓸 수 있는 내용으로 구성했습니다.`,
    category: '창업/프리랜서',
    level: '중급',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=340&fit=crop',
    instructor: {
      id: 'inst-006',
      name: '박은진',
      title: '전 대학병원 간호사 · 현 의료 크리에이터 / 간호사 커리어 코치',
      profileImageUrl: 'https://randomuser.me/api/portraits/women/12.jpg',
      bio: '9년간 대학병원 간호사로 근무 후 유튜브 채널과 강의 플랫폼으로 독립했습니다. 현재 구독자 15만명의 의료 채널을 운영하며 간호사 커리어 코칭을 제공하고 있습니다.',
      experienceYears: 9,
    },
    curriculum: [
      {
        id: 'sec-006-1',
        title: '간호사 창업 마인드셋',
        lessons: [
          { id: 'les-006-1-1', title: '간호사 창업 성공 사례 분석', durationMinutes: 25, isFreePreview: true },
          { id: 'les-006-1-2', title: '나에게 맞는 창업 모델 찾기', durationMinutes: 20, isFreePreview: false },
        ],
      },
      {
        id: 'sec-006-2',
        title: '콘텐츠 & 브랜딩',
        lessons: [
          { id: 'les-006-2-1', title: '간호사 SNS 개인 브랜딩 전략', durationMinutes: 30, isFreePreview: false },
          { id: 'les-006-2-2', title: '강의 제작 및 플랫폼 등록하기', durationMinutes: 35, isFreePreview: false },
          { id: 'les-006-2-3', title: '의료 콘텐츠 저작권과 법적 주의사항', durationMinutes: 18, isFreePreview: false },
        ],
      },
      {
        id: 'sec-006-3',
        title: '사업자 운영',
        lessons: [
          { id: 'les-006-3-1', title: '1인 사업자 등록과 세금 기초', durationMinutes: 22, isFreePreview: false },
          { id: 'les-006-3-2', title: '첫 수익 만들기 30일 플랜', durationMinutes: 28, isFreePreview: false },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-006-1',
        authorName: '강지수',
        authorBackground: '소아과 병동 7년 경력',
        rating: 5,
        content: '강의 들은 지 6개월 만에 인스타 팔로워 2만명, 첫 온라인 강의 출시까지 했어요. 구체적인 실행 가이드가 정말 좋았습니다.',
        createdAt: '2025-09-20',
      },
    ],
    price: 248000,
    discountedPrice: 198000,
    totalStudents: 298,
    totalDurationHours: 4,
    totalLessons: 8,
    rating: 4.8,
    reviewCount: 48,
    tags: ['창업', '프리랜서', '개인브랜딩', '유튜브', '탈임상'],
    isFeatured: false,
    isNew: true,
    publishedAt: '2026-01-15',
    learningOutcomes: [
      '간호사 출신 창업가의 다양한 비즈니스 모델을 이해할 수 있다',
      'SNS 개인 브랜딩 전략을 수립하고 실행할 수 있다',
      '강의 플랫폼에 첫 강의를 등록하는 과정을 완료할 수 있다',
      '1인 사업자 등록과 기본 세금 관리를 할 수 있다',
    ],
    requirements: [
      '간호사 또는 의료 경험 보유자',
      '독립적인 커리어를 꿈꾸는 분',
      '기본적인 스마트폰/컴퓨터 활용 능력',
    ],
  },
];

export function getCourseById(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id);
}

export function getCourseBySlug(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function getFeaturedCourses(): Course[] {
  return COURSES.filter((c) => c.isFeatured);
}

export function getCoursesByCategory(category: string): Course[] {
  return COURSES.filter((c) => c.category === category);
}
