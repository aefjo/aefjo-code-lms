import { Progress } from '@/components/ui/progress';
import { Enrollment } from '@/types/enrollments';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

type ProgressCardProps = {
  enrollment: Enrollment;
};

const ProgressCard = ({ enrollment }: ProgressCardProps) => {
  const {
    course,
    totalLessons,
    completedLessons,
    progressPercentage
  } = enrollment;

  return (
    <Link href={`/courses/${course.id}`}>
      <div className="border p-7 bg-[#0F1113] hover:bg-zinc-900">
        <Image
          src={course.bannerImage}
          alt={course.title}
          width={200}
          height={120}
          className="w-full object-cover mb-4"
        />

        <div>
          <h2 className="mb-4 font-semibold text-xl">{course.title}</h2>

          <p className="line-clamp-2 mb-4 text-gray-400">
            {course.desc}
          </p>

          <p className="mb-1.5 text-gray-500">
            {completedLessons}/{totalLessons} Modules
          </p>

          <Progress
            value={progressPercentage}
            className="rounded-none"
          />
        </div>
      </div>
    </Link>
  );
};


export default ProgressCard;
