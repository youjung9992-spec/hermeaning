const STATS = [
  { value: '2,400+', label: '누적 수강생' },
  { value: '4.9점', label: '평균 강의 평점' },
  { value: '12개', label: '전문 강의' },
  { value: '93%', label: '취업 성공률' },
];

export function StatsSection() {
  return (
    <section className="bg-white border-y border-neutral-200 py-10">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {STATS.map((stat) => (
          <div key={stat.label} className="py-2">
            <div className="text-3xl font-bold text-primary-600 mb-1">{stat.value}</div>
            <div className="text-sm text-neutral-500">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
