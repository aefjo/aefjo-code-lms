'use client';

import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import CourseCard from '../../courses/_components/CourseCard'
import { Course } from '@/types/enrollments'
import axios from 'axios'
import { Skeleton } from '@/components/ui/skeleton'
import Link from 'next/link';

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
      setCourseList(result.data.data.slice(0, 4));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false)
    }
  }

  // Jumlah skeleton card saat loading
  const skeletonCount = 4;

  return (
    <div className='relative mt-8 px-30'>
      <div className='mb-3 flex justify-between items-center'>
        <h2 className='text-2xl mb-2 font-semibold'>
          {loading ? <Skeleton className="w-64 h-8 animate-pulse" /> : 'Level Up With More Courses'}
        </h2>
        {!loading && (
          <Link href={'/courses'}>
            <Button className='bg-[#6baf45] text-white cursor-pointer hover:bg-green-600' variant={'default'} size={'sm'}>
              View All <ArrowRight />
            </Button>
          </Link>
        )}
      </div>

      <div className='grid grid-cols-4 gap-10'>
        {loading
          ? Array.from({ length: skeletonCount }).map((_, idx) => (
            <div key={idx} className='space-y-3'>
              {/* Banner Preview */}
              <Skeleton className='w-full h-[180px] rounded-xl animate-pulse' />
              {/* Title */}
              <Skeleton className='w-3/4 h-6 rounded-md animate-pulse' />
              {/* Description */}
              <Skeleton className='w-5/6 h-4 rounded-md animate-pulse' />
            </div>
          ))
          : courseList.map((course) => (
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
          ))
        }
      </div>
    </div>
  )
}

export default CourseList;