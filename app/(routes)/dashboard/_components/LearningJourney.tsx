'use client';

import React, { useEffect, useState } from 'react';
import ProgressCard from './ProgressCard';
import axios from 'axios';
import type { Enrollment, EnrollmentsResponse } from '@/types/enrollments';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const LearningJourney = () => {
  const [loading, setLoading] = useState(false);
  const [enrolledCourses, setEnrollCourses] = useState<Enrollment[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    GetUserEnrolledCourses();
  }, []);

  const GetUserEnrolledCourses = async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await axios.get<EnrollmentsResponse>('/api/enrollments');
      setEnrollCourses(result.data.data || []);
      
    } catch (err: any) {
      console.error(err);
      setError('Failed to load your enrolled courses');
    } finally {
      setLoading(false);
    }
  };

  const skeletonCount = 3;

  return (
    <div className="relative mt-8 px-30">
      <div className="mb-3">
        <h2 className="text-2xl mb-2 font-semibold">
          {loading ? <Skeleton className="w-64 h-8" /> : 'Your Learning Journey'}
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-10">
        {loading ? (
          Array.from({ length: skeletonCount }).map((_, idx) => (
            <div key={idx} className="space-y-4">
              <Skeleton className="w-full h-[220px] rounded-xl animate-pulse" />
              <Skeleton className="w-3/4 h-6 rounded-md animate-pulse" />
              <Skeleton className="w-1/2 h-4 rounded-md animate-pulse" />
            </div>
          ))
        ) : error ? (
          <div className="col-span-3 text-center text-red-500">{error}</div>
        ) : enrolledCourses.length === 0 ? (
          <div className="col-span-3 flex flex-col items-center gap-4 text-center text-gray-300 py-12">
  {/* Ikon buku terbuka lebih kecil */}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-20 h-20 text-gray-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 20h9M12 4h9M3 6h.01M3 12h.01M3 18h.01M21 6V18a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2z"
    />
  </svg>

  {/* Pesan */}
  <h3 className="text-xl font-semibold text-white">
    You are not enrolled in any courses yet
  </h3>
  <p className="max-w-sm text-gray-400">
    Start your learning journey today! Explore our courses and gain new skills.
  </p>

  {/* Tombol */}
  <Link href="/courses">
    <Button className="bg-[#6baf45] text-white px-6 py-2 shadow-md hover:bg-green-600 hover:scale-105 transition-all duration-300 cursor-pointer">
      Explore Courses
    </Button>
  </Link>
</div>
        ) : (
          enrolledCourses.map((enrollment) => (
            <ProgressCard
              key={enrollment.enrollmentId}
              enrollment={enrollment}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default LearningJourney;