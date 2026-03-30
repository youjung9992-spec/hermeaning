export interface Testimonial {
  id: string;
  name: string;
  background: string;
  currentRole: string;
  content: string;
  avatarUrl: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-001',
    name: '박소현',
    background: '내과 병동 4년',
    currentRole: '메드트로닉 영업 대리',
    content: '임상 5년 차에 번아웃이 왔을 때 허미닝을 만났어요. 3개월 강의 듣고 준비해서 글로벌 의료기기 회사에 입사했습니다. 연봉도 오르고, 무엇보다 매일 아침이 기대됩니다.',
    avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
  },
  {
    id: 'test-002',
    name: '최유진',
    background: 'ICU 6년',
    currentRole: '건강보험심사평가원 심사직',
    content: '보험심사 강의로 심사평가원 필기와 면접을 한번에 합격했어요. 강사님이 현직자라서 실무 팁이 정말 많았고, 커뮤니티에서 스터디도 할 수 있어서 좋았습니다.',
    avatarUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5,
  },
  {
    id: 'test-003',
    name: '조현진',
    background: '응급실 4년',
    currentRole: '헬스케어 스타트업 서비스 기획자',
    content: 'IT는 코딩해야 한다는 편견이 있었는데, 강의 듣고 기획자 포트폴리오 만들어서 스타트업 취업했어요. 간호사 경험이 오히려 큰 강점이 된다는 걸 알았습니다.',
    avatarUrl: 'https://randomuser.me/api/portraits/women/21.jpg',
    rating: 5,
  },
];
