'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Chapter } from '@/types/course';
import Link from 'next/link';
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

type CourseChaptersProps = {
  chapters?: Chapter[];
  id: number | string;
  loading?: boolean;
};

const CourseChapters = ({ chapters, id, loading = false }: CourseChaptersProps) => {

  let lessonCounter = 0;

  return (
    <div className="relative w-full px-30 mt-7">
      <div className="border p-5">

        {loading ? (
          // Skeleton placeholder untuk loading
          <div className="flex flex-col gap-5">
            {[1, 2, 3].map((_, chapterIndex) => (
              <div key={chapterIndex} className="flex flex-col gap-3">
                <Skeleton className="h-8 w-1/2 rounded" /> {/* Chapter title */}
                <div className="flex flex-col gap-2">
                  {[1, 2, 3].map((_, lessonIndex) => (
                    <div key={lessonIndex} className="flex justify-between items-center gap-5">
                      <div className="flex gap-10">
                        <Skeleton className="h-5 w-16 rounded" /> {/* Lesson number */}
                        <Skeleton className="h-5 w-64 rounded" /> {/* Lesson title */}
                      </div>
                      <Skeleton className="h-8 w-20 rounded" /> {/* XP button */}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Render chapters & lessons ketika data siap
          chapters?.map((chapter, index) => (
            <Accordion type="single" collapsible key={chapter.id}>
              <AccordionItem value={`item-${chapter.id}`}>
                <AccordionTrigger className="bg-[#0F1113] px-6 rounded-none">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex gap-10">
                      <h2 className="text-2xl">{index + 1}</h2>
                      <h2 className="text-2xl">{chapter.title}</h2>
                    </div>
                    <h2 className="text-2xl text-yellow-500">Pro</h2>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {chapter.lessons.map((lesson) => {
                    lessonCounter++;
                    return (
                      <div className="p-5 flex items-center justify-between bg-zinc-800" key={lesson.id}>
                        <div className="flex items-center gap-10">
                          <h2 className="text-xl">Lesson {lessonCounter}</h2>
                          <h2 className="text-xl">{lesson.title}</h2>
                        </div>

                        <Link href={`/courses/${id}/${chapter.id}/${lesson.slug}`}>
                          <Button className="cursor-pointer bg-yellow-500">{lesson.xp} xp</Button>
                        </Link>
                      </div>
                    );
                  })}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))
        )}
      </div>
    </div>
  );
};

export default CourseChapters;