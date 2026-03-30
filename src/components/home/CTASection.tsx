import Link from 'next/link';

export function CTASection() {
  return (
    <section className="bg-primary-600 py-20 px-4 text-white text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">지금 바로 시작하세요</h2>
        <p className="text-primary-100 text-lg mb-8 leading-relaxed">
          탈임상을 결심한 순간이 가장 좋은 시작입니다.<br />
          2,400명의 간호사가 이미 새로운 커리어를 시작했습니다.
        </p>
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold px-8 py-4 rounded-xl text-base hover:bg-primary-50 transition-colors"
        >
          무료 강의 미리보기
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
