'use client'

import React, { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import CourseCard from './CourseCard'
import { Course } from '@/types/enrollments'
import axios from 'axios'
import { Skeleton } from '@/components/ui/skeleton'

const CourseList = () => {

  const [loading, setLoading] = useState(false);
  const [courseList, setCourseList] = useState<Course[]>([]);

  useEffect(() => {
    GetAllCourses();
  }, []);

  const GetAllCourses = async () => {
    try {
      setLoading(true);
      const result = await axios.get('/api/courses');
      setCourseList(result.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false)
    }
  }

  // Skeleton grid, sesuai jumlah kolom
  const skeletonCount = 8; // bisa disesuaikan jumlah skeleton saat loading

  return (
    <div className='relative mt-8 px-30'>
      <div className='mb-3'>
        <h2 className='text-2xl mb-2 font-semibold'>Explore Our Courses</h2>
        <p className='text-gray-400'>Start learning today and unlock your full potential.</p>
      </div>

      {loading ? (
        <div className='grid grid-cols-4 gap-10'>
          {Array.from({ length: skeletonCount }).map((_, idx) => (
            <div key={idx} className="flex flex-col gap-3 animate-pulse">
              <Skeleton className='w-full h-48 rounded-lg' />
              <Skeleton className='w-3/4 h-5 rounded' />
              <Skeleton className='w-1/2 h-5 rounded' />
            </div>
          ))}
        </div>
      ) : (
        <div className='grid grid-cols-4 gap-10'>
          {courseList.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.title}
              desc={course.desc}
              bannerImage={course.bannerImage}
              level={course.level}
              tags={course.tags}
              editorType={course.editorType}
            />
          ))}
        </div>
      )}

    </div>
  )
}

export default CourseList