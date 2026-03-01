'use client'

import Header from '@/app/_components/Header'
import React, { useEffect, useState } from 'react'
import Footer from '@/app/_components/Footer'
import { Button } from '@/components/ui/button'
import CourseChapters from './_components/CourseChapters'
import CourseStatus from './_components/CourseStatus'
import CommunityHelpSection from './_components/CommunityHelpSection'
import { useParams } from 'next/navigation'
import { Course } from '@/types/course'
import axios from 'axios'
import { Skeleton } from '@/components/ui/skeleton'

const CoursePage = () => {
  const params = useParams();
  const courseIdParam = params?.courseId;

  // Pastikan selalu string
  const courseId = courseIdParam ? String(courseIdParam) : undefined;

  const [loading, setLoading] = useState(true);
  const [courseDetail, setCourseDetail] = useState<Course | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (courseId) {
      GetCourseDetail();
    }
  }, [courseId]);

  const GetCourseDetail = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await axios.get(`/api/courses/${courseId}`);
      setCourseDetail(result.data.data);
    } catch (err: any) {
      console.error('Failed to fetch course detail:', err);
      setError('Failed to load course data');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative w-full min-h-screen bg-[#0A0A0A] text-white">
      <Header />

      {/* Banner */}
      <div className="relative w-full h-[480px] bg-[url('/assets/cozy-bg.gif')] bg-cover flex items-center px-30">
        <div className='relative'>
          {loading ? (
            <div className="flex flex-col gap-3">
              <Skeleton className="h-10 w-64 rounded" />
              <Skeleton className="h-6 w-96 rounded" />
              <Skeleton className="h-12 w-40 rounded mt-5" />
            </div>
          ) : (
            <>
              <h2 className='font-bold text-5xl '>{courseDetail?.title}</h2>
              <p className='text-shadow-white text-xl mt-3'>{courseDetail?.desc}</p>
              <Button className='mt-7 cursor-pointer bg-[#6baf45] text-white tracking-wider' size={'lg'}>
                {/* Start Course */}
                Continue Learning
              </Button>
            </>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-50 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none"></div>
      </div>

      {/* Course Progress */}
      <CourseStatus courseId={courseDetail?.id} />

      {/* Chapters */}
      {courseId && (
        <CourseChapters
          chapters={courseDetail?.chapters}
          id={courseId} // ✅ sekarang selalu string
          loading={loading}
        />
      )}

      <CommunityHelpSection />
      <Footer />

      {/* Error message */}
      {error && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-red-600 px-4 py-2 rounded">
          {error}
        </div>
      )}
    </div>
  )
}

export default CoursePage