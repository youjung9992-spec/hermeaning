'use client';

import { useState } from 'react';
import { CurriculumSection as CurriculumSectionType } from '@/types/course';

interface CurriculumSectionProps {
  sections: CurriculumSectionType[];
}

export function CurriculumSection({ sections }: CurriculumSectionProps) {
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set([sections[0]?.id])
  );

  function toggleSection(id: string) {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const totalMinutes = sections.flatMap((s) => s.lessons).reduce(
    (sum, l) => sum + l.durationMinutes,
    0
  );
  const totalLessons = sections.flatMap((s) => s.lessons).length;

  return (
    <div>
      <h2 className="text-xl font-bold text-neutral-900 mb-2">커리큘럼</h2>
      <p className="text-sm text-neutral-500 mb-5">
        총 {sections.length}섹션 · {totalLessons}개 강의 · {Math.round(totalMinutes / 60)}시간 {totalMinutes % 60}분
      </p>

      <div className="border border-neutral-200 rounded-2xl overflow-hidden">
        {sections.map((section, idx) => {
          const isOpen = openSections.has(section.id);
          const sectionMinutes = section.lessons.reduce((s, l) => s + l.durationMinutes, 0);

          return (
            <div key={section.id} className={idx > 0 ? 'border-t border-neutral-200' : ''}>
              {/* Section header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between px-5 py-4 bg-neutral-50 hover:bg-neutral-100 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <svg
                    className={`w-4 h-4 text-neutral-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  <span className="font-semibold text-sm text-neutral-900">{section.title}</span>
                </div>
                <span className="text-xs text-neutral-400">
                  {section.lessons.length}개 · {Math.floor(sectionMinutes / 60) > 0 ? `${Math.floor(sectionMinutes / 60)}시간 ` : ''}{sectionMinutes % 60}분
                </span>
              </button>

              {/* Lessons */}
              {isOpen && (
                <div>
                  {section.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="flex items-center justify-between px-5 py-3 border-t border-neutral-100"
                    >
                      <div className="flex items-center gap-3">
                        {lesson.isFreePreview ? (
                          <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4 text-neutral-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                        )}
                        <span className="text-sm text-neutral-700">{lesson.title}</span>
                        {lesson.isFreePreview && (
                          <span className="text-xs bg-primary-100 text-primary-600 font-semibold px-2 py-0.5 rounded-full">
                            무료 미리보기
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-neutral-400 flex-shrink-0 ml-3">
                        {lesson.durationMinutes}분
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
