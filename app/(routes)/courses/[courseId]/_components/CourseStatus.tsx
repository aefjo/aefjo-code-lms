'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ClipboardCheck, Star } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';
import { Skeleton } from '@/components/ui/skeleton';

type CourseStatusProps = {
  courseId: number | undefined;
};

export type CourseProgress = {
  totalLessons: number;
  completedLessons: number;
  totalXP: number;
  earnedXP: number;
};

export type CourseProgressResponse = {
  success: boolean;
  data: CourseProgress;
};

const CourseStatus = ({ courseId }: CourseStatusProps) => {
  const [progress, setProgress] = useState<CourseProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      if (!courseId) return;
      try {
        setLoading(true);
        const res = await axios.get<CourseProgressResponse>(
          `/api/courses/${courseId}/progress`
        );
        if (res.data.success) {
          setProgress(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch course progress:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, [courseId]);

  const exercisePercent =
    progress && progress.totalLessons > 0
      ? (progress.completedLessons / progress.totalLessons) * 100
      : 0;

  const xpPercent =
    progress && progress.totalXP > 0
      ? (progress.earnedXP / progress.totalXP) * 100
      : 0;

  return (
    <div className="relative w-full px-30 mt-7">
      <div className="relative w-full grid grid-cols-3 gap-10">
        {/* Exercises */}
        <div className="relative flex items-center gap-3">
          <ClipboardCheck width={50} height={50} />
          <div className="relative w-full">
            {loading ? (
              <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-3/4 rounded" />
                <Skeleton className="h-3 w-full rounded" />
              </div>
            ) : (
              <>
                <h2 className="flex justify-between items-center text-xl">
                  Chapter{" "}
                  <span className="text-gray-400">
                    {progress?.completedLessons ?? 0}/{progress?.totalLessons ?? 0}
                  </span>
                </h2>
                <Progress value={exercisePercent} className="rounded-none" />
              </>
            )}
          </div>
        </div>

        {/* XP */}
        <div className="relative flex items-center gap-3">
          <Star width={50} height={50} />
          <div className="relative w-full">
            {loading ? (
              <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-3/4 rounded" />
                <Skeleton className="h-3 w-full rounded" />
              </div>
            ) : (
              <>
                <h2 className="flex justify-between items-center text-xl">
                  XP Earned{" "}
                  <span className="text-gray-400">
                    {progress?.earnedXP ?? 0}/{progress?.totalXP ?? 0}
                  </span>
                </h2>
                <Progress value={xpPercent} className="rounded-none" />
              </>
            )}
          </div>
        </div>

        {/* Upgrade */}
        <div className="flex flex-col items-center">
          {loading ? (
            <div className="flex flex-col gap-2 w-full items-center">
              <Skeleton className="h-5 w-32 rounded" />
              <Skeleton className="h-3 w-48 rounded" />
              <Skeleton className="h-8 w-24 rounded mt-2" />
            </div>
          ) : (
            <>
              <h2 className="text-xl">Upgrade To Pro ?</h2>
              <p className="text-sm mt-2">
                Join Pro Membership and Get All course access
              </p>
              <Link href="/" className="mt-2">
                <Button
                  variant="default"
                  size="sm"
                  className="bg-yellow-500 text-white cursor-pointer"
                >
                  Upgrade
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseStatus;