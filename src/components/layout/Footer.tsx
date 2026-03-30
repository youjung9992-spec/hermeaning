import Link from 'next/link';
import { SITE_NAME } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">{SITE_NAME}</h3>
            <p className="text-sm leading-relaxed">
              탈임상을 꿈꾸는 간호사를 위한<br />
              커리어 전환 전문 강의 플랫폼
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">강의</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/courses?category=의료기기" className="hover:text-white transition-colors">의료기기 영업</Link></li>
              <li><Link href="/courses?category=보험심사" className="hover:text-white transition-colors">보험심사</Link></li>
              <li><Link href="/courses?category=임상연구" className="hover:text-white transition-colors">임상연구(CRC)</Link></li>
              <li><Link href="/courses?category=헬스케어IT" className="hover:text-white transition-colors">헬스케어 IT</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">고객 지원</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white transition-colors cursor-pointer">자주 묻는 질문</li>
              <li className="hover:text-white transition-colors cursor-pointer">환불 정책</li>
              <li className="hover:text-white transition-colors cursor-pointer">이용약관</li>
              <li className="hover:text-white transition-colors cursor-pointer">개인정보처리방침</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-800 pt-6 text-xs text-neutral-500 flex flex-col sm:flex-row justify-between gap-2">
          <p>© 2026 {SITE_NAME}. All rights reserved.</p>
          <p>사업자등록번호: 000-00-00000 | 통신판매업신고: 제0000-서울-0000호</p>
        </div>
      </div>
    </footer>
  );
}
