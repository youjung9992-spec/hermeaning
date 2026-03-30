import Image from 'next/image';
import { Instructor } from '@/types/course';

interface InstructorCardProps {
  instructor: Instructor;
}

export function InstructorCard({ instructor }: InstructorCardProps) {
  return (
    <div>
      <h2 className="text-xl font-bold text-neutral-900 mb-5">강사 소개</h2>
      <div className="flex items-start gap-4">
        <Image
          src={instructor.profileImageUrl}
          alt={instructor.name}
          width={72}
          height={72}
          className="rounded-full object-cover flex-shrink-0"
        />
        <div>
          <div className="font-bold text-neutral-900 text-lg">{instructor.name}</div>
          <div className="text-sm text-primary-600 font-medium mb-3">{instructor.title}</div>
          <p className="text-sm text-neutral-600 leading-relaxed">{instructor.bio}</p>
          <div className="mt-3 text-xs text-neutral-400">
            임상 경력 {instructor.experienceYears}년
          </div>
        </div>
      </div>
    </div>
  );
}
