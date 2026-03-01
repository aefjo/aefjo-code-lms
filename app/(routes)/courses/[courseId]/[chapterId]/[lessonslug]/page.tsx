'use client';

import Header from '@/app/_components/Header';
import React, { useEffect, useState } from 'react';
import SplitterLayout from 'react-splitter-layout';
import 'react-splitter-layout/lib/index.css';
import ContentSection from './_components/ContentSection';
import CodeEditor from './_components/CodeEditor';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { Lesson, LessonResponse } from '@/types/lesson';
import Link from 'next/link';

const Page = () => {

  const router = useRouter();
  const params = useParams<{ lessonslug: string }>();
  const lessonslug = params?.lessonslug;

  const [loading, setLoading] = useState(false);
  const [lessonDetail, setLessonDetail] = useState<Lesson | null>(null);
  const [prevLesson, setPrevLesson] = useState<Lesson | null>(null);
  const [nextLesson, setNextLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    if (!lessonslug) return;
    GetLessonDetail();
  }, [lessonslug]);

  const GetLessonDetail = async () => {
    try {
      setLoading(true);

      const result = await axios.get<LessonResponse>(
        `/api/lesson/${lessonslug}`
      );

      setLessonDetail(result.data.data);
      setPrevLesson(result.data.prev);
      setNextLesson(result.data.next);

    } catch (error) {
      console.log(`Error : ${error}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div>
      <Header />

      <div className='border-t-4'>
        <SplitterLayout percentage primaryMinSize={40} secondaryInitialSize={60}>
          <div>
            <ContentSection lessonDetail={lessonDetail} loading={loading} />
          </div>
          <div>
            <CodeEditor lessonDetail={lessonDetail} loading={loading} />
          </div>
        </SplitterLayout>

        <div className='fixed bottom-0 w-full bg-zinc-900 flex p-4 justify-between items-center'>


          {/* LEFT */}
          {!loading ? (
            <Link
              href={
                prevLesson
                  ? `/courses/${prevLesson.courseId}/${prevLesson.chapterId}/${prevLesson.slug}`
                  : '/dashboard'
              }
            >
              <Button className='cursor-pointer'>
                {prevLesson ? 'Prev' : 'Back to Dashboard'}
              </Button>
            </Link>
          ) : (
            <div /> // placeholder biar layout tetap balance
          )}

          {/* CENTER */}
          <div className='flex gap-3 items-center'>
            {!loading && <Star width={30} height={30} color='#DC143C' />}
            <h2 className='text-xl'>
              {!loading ? (
                <>
                  You Can Earn{' '}
                  <span className='text-3xl text-yellow-500'>
                    {lessonDetail?.xp ?? 0}
                  </span>{' '}
                  XP
                </>
              ) : (
                <span className='text-zinc-500'>Loading lesson...</span>
              )}
            </h2>
          </div>


          {/* RIGHT */}
          {!loading ? (
            <Link
              href={
                nextLesson
                  ? `/courses/${nextLesson.courseId}/${nextLesson.chapterId}/${nextLesson.slug}`
                  : '/dashboard'
              }
            >
              <Button className='cursor-pointer'>
                {nextLesson ? 'Next' : 'Finish'}
              </Button>
            </Link>
          ) : (
            <div />
          )}

        </div>
      </div>
    </div>
  );
};

export default Page;