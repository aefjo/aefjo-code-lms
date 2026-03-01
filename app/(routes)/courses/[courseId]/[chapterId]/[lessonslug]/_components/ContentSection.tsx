// 'use client';

// import { Skeleton } from '@/components/ui/skeleton';
// import { Lesson } from '@/types/lesson';
// import { BookOpen, Lightbulb, ListCheck } from 'lucide-react';
// import React from 'react'

// type ContentSectionProps = {
//   lessonDetail: Lesson | undefined,
//   loading: boolean,
// }

// const ContentSection = ({ lessonDetail, loading }: ContentSectionProps) => {
//   return (
//     <div className='relative p-10 mb-30'>

//       {loading || !lessonDetail ?
//         <Skeleton className='h-full w-full m-10 rounded-2xl' />
//         :
//         <div>
//           <h2 className='text-3xl my-3 flex items-center gap-3'><BookOpen className='text-[#6baf45]' size={26}/>{lessonDetail?.title}</h2>
//           <div className='text-justify' dangerouslySetInnerHTML={{ __html: lessonDetail?.desc }}></div>

//           <div>
//             <h2 className='text-3xl mt-4  flex items-center gap-3'><ListCheck className='text-blue-700' size={26} /> Task</h2>
//             <div className='p-4 border mt-2 rounded-xl bg-zinc-800' dangerouslySetInnerHTML={{ __html: lessonDetail?.task }}></div>
//           </div>

//           <div>
//             <h2 className='text-3xl mt-4 flex gap-2 items-center text-yellow-500'><Lightbulb size={26} /> Hint</h2>
//             <div className='p-4 border mt-2 rounded-xl bg-zinc-800' dangerouslySetInnerHTML={{ __html: lessonDetail?.hint }}></div>
//           </div>

//         </div>
        
//       }



//     </div>
//   )
// }

// export default ContentSection

'use client';

import { Skeleton } from '@/components/ui/skeleton';
import { Lesson } from '@/types/lesson';
import { BookOpen, Lightbulb, ListCheck } from 'lucide-react';
import React from 'react';

type ContentSectionProps = {
  lessonDetail: Lesson | null;
  loading: boolean;
};

const ContentSection = ({ lessonDetail, loading }: ContentSectionProps) => {

  if (loading || !lessonDetail) {
    return (
      <div className="p-10">
        <Skeleton className="h-[500px] w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="relative p-10 mb-30">

      <h2 className="text-3xl my-3 flex items-center gap-3">
        <BookOpen className="text-[#6baf45]" size={26} />
        {lessonDetail.title}
      </h2>

      <div
        className="bg-zinc-900/60 backdrop-blur-sm pl-6 pr-6 py-6 border border-zinc-800 rounded-2xl shadow-lg shadow-cyan-900/20"
    //     className="
    //   pl-6 pr-6 py-6 
    //   bg-zinc-900/60 backdrop-blur-sm
    //   border border-zinc-800
    //   rounded-2xl
    //   shadow-lg shadow-cyan-900/20
    //   prose prose-invert max-w-none
    //   prose-headings:text-cyan-400
    //   prose-headings:font-bold
    //   prose-p:text-zinc-300
    //   prose-strong:text-cyan-300
    //   prose-code:text-cyan-300
    //   prose-code:bg-zinc-800
    //   prose-code:px-2
    //   prose-code:py-1
    //   prose-code:rounded-md
    //   prose-li:marker:text-cyan-400
    //   prose-ul:space-y-2
    // "
        dangerouslySetInnerHTML={{ __html: lessonDetail.desc }}
      >
      </div>

      {/* TASK */}
      <div>
        <h2 className="text-3xl mt-6 flex items-center gap-3">
          <ListCheck className="text-blue-700" size={26} />
          Task
        </h2>

        <div
          className="mt-2 bg-zinc-800/60 backdrop-blur-sm pl-6 pr-6 py-6 border border-zinc-800 rounded-2xl shadow-lg shadow-cyan-900/20"
          dangerouslySetInnerHTML={{ __html: lessonDetail.task }}
        />
      </div>

      {/* HINT */}
      <div>
        <h2 className="text-3xl mt-6 flex gap-2 items-center text-yellow-500">
          <Lightbulb size={26} />
          Hint
        </h2>

        <div
          className="mt-2 bg-zinc-800/60 backdrop-blur-sm pl-6 pr-6 py-6 border border-zinc-800 rounded-2xl shadow-lg shadow-cyan-900/20"
          dangerouslySetInnerHTML={{ __html: lessonDetail.hint }}
        />
      </div>

    </div>
  );
};

export default ContentSection;