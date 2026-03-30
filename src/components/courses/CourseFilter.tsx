'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { COURSE_CATEGORIES, COURSE_LEVELS } from '@/lib/constants';

export function CourseFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get('category') ?? '';
  const currentLevel = searchParams.get('level') ?? '';

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/courses?${params.toString()}`);
  }

  return (
    <div className="space-y-6">
      {/* Category filter */}
      <div>
        <h3 className="font-semibold text-sm text-neutral-900 mb-3">카테고리</h3>
        <div className="space-y-2">
          <button
            onClick={() => updateFilter('category', '')}
            className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
              !currentCategory
                ? 'bg-primary-100 text-primary-700 font-semibold'
                : 'text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            전체
          </button>
          {COURSE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => updateFilter('category', cat)}
              className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                currentCategory === cat
                  ? 'bg-primary-100 text-primary-700 font-semibold'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Level filter */}
      <div>
        <h3 className="font-semibold text-sm text-neutral-900 mb-3">수준</h3>
        <div className="space-y-2">
          <button
            onClick={() => updateFilter('level', '')}
            className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
              !currentLevel
                ? 'bg-primary-100 text-primary-700 font-semibold'
                : 'text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            전체
          </button>
          {COURSE_LEVELS.map((level) => (
            <button
              key={level}
              onClick={() => updateFilter('level', level)}
              className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                currentLevel === level
                  ? 'bg-primary-100 text-primary-700 font-semibold'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
