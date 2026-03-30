interface FailPageProps {
  searchParams: Promise<{ code?: string; message?: string }>;
}

export default async function PaymentFailPage({ searchParams }: FailPageProps) {
  const params = await searchParams;
  const code = params.code ?? 'UNKNOWN_ERROR';
  const message = decodeURIComponent(params.message ?? '알 수 없는 오류가 발생했습니다.');

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      {/* Fail icon */}
      <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>

      <h1 className="text-2xl font-bold text-neutral-900 mb-2">결제에 실패했습니다</h1>
      <p className="text-neutral-500 mb-8">아래 오류 내용을 확인하고 다시 시도해 주세요.</p>

      <div className="bg-red-50 rounded-2xl p-6 text-left space-y-3 mb-8 border border-red-100">
        <div className="flex justify-between text-sm">
          <span className="text-neutral-500">오류 코드</span>
          <span className="text-red-600 font-mono text-xs">{code}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-neutral-500">오류 메시지</span>
          <span className="text-red-700 font-medium text-right max-w-64">{message}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="javascript:history.back()"
          className="inline-block bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 px-8 rounded-xl transition-colors"
        >
          다시 시도하기
        </a>
        <a
          href="/courses"
          className="inline-block border-2 border-neutral-300 text-neutral-600 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-xl transition-colors"
        >
          강의 목록으로
        </a>
      </div>
    </div>
  );
}
