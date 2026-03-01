// 'use client';

// import React from 'react';
// import {
//     SandpackProvider,
//     SandpackLayout,
//     SandpackCodeEditor,
//     SandpackPreview,
//     useSandpack,
// } from "@codesandbox/sandpack-react";
// import SplitterLayout from 'react-splitter-layout';
// import { Button } from '@/components/ui/button';
// import { freeCodeCampDark } from "@codesandbox/sandpack-themes";
// import { Lesson } from '@/types/lesson';

// type CodeEditorChildrenProps = {
//   lessonDetail: Lesson | undefined,
//   loading: boolean,
// }


// const CodeEditorChildren = ({ onCompleteExercise, IsCompleted }: any) => {

//     const { sandpack } = useSandpack();

//     return (
//         <div className='font-game absolute bottom-40 flex gap-5 right-5'>
//                                 <Button variant={'default'} size={'sm'} className='text-sm cursor-pointer' onClick={() => {sandpack.runSandpack()}} >Run Code</Button>
//                                 <Button variant={'default'} size={'sm'} className='text-sm cursor-pointer' > Check </Button>
//                             </div>
//     );

// }

// const CodeEditor = ({ lessonDetail, loading }: CodeEditorChildrenProps) => {

    

//     return (
//         <div>
//             <SandpackProvider 
//             //@ts-ignore
//             template={lessonDetail?.editorType ?? "static"} files={ lessonDetail?.starterCode ?? { "/index.html": "<!-- Loading -->\n" } } style={{ height: '100vh' }} options={{ autorun: false, autoReload: false }} theme={freeCodeCampDark} >
//                 <SandpackLayout style={{ height: '100%' }}>
//                     <SplitterLayout percentage primaryMinSize={30} secondaryMinSize={30} secondaryInitialSize={50}>
//                         <div className='relative h-full'>
//                             <SandpackCodeEditor style={{ height: '100%' }} showTabs />
//                             <CodeEditorChildren />
//                         </div>
//                         <SandpackPreview style={{ height: '100%' }} showNavigator showOpenInCodeSandbox={false} showOpenNewtab />
//                     </SplitterLayout>
//                 </SandpackLayout>
//             </SandpackProvider>
//         </div>
//     )
// }

// export default CodeEditor


'use client';

import React from 'react';
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
  useSandpack,
} from "@codesandbox/sandpack-react";
import SplitterLayout from 'react-splitter-layout';
import { Button } from '@/components/ui/button';
import { freeCodeCampDark } from "@codesandbox/sandpack-themes";
import { Lesson } from '@/types/lesson';
import { toast } from 'sonner';

type CodeEditorProps = {
  lessonDetail: Lesson | null;
  loading: boolean;
};

type CodeEditorChildrenProps = {
  onRun?: () => void;
};

const CodeEditorChildren = ({ onRun }: CodeEditorChildrenProps) => {

  const { sandpack } = useSandpack();

  const onCompleteLesson = async () => {
    toast.success('Exercise Complete')
  }

  return (
    <div className="absolute bottom-40 flex gap-5 right-5">
      <Button
        size="sm"
        className="cursor-pointer"
        onClick={() => {
          sandpack.runSandpack();
          onRun?.();
        }}
      >
        Run Code
      </Button>

      <Button size="sm" className="cursor-pointer" onClick={() => {onCompleteLesson()}}>
        Check
      </Button>
    </div>
  );
};

const CodeEditor = ({ lessonDetail, loading }: CodeEditorProps) => {

  if (loading || !lessonDetail) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading Editor...
      </div>
    );
  }

  return (
    <SandpackProvider
    //@ts-ignore
      template={lessonDetail.editorType ?? "static"}
      // files={{
      //   "/index.html":
      //     lessonDetail.starterCode?.html ??
      //     "<!-- Mulai di sini -->\n",
      // }}
      files={ lessonDetail?.starterCode } 
      theme={freeCodeCampDark}
      options={{
        autorun: false,
        autoReload: false,
      }}
      style={{ height: "100vh" }}
    >
      <SandpackLayout style={{ height: "100%" }}>
        <SplitterLayout
          percentage
          primaryMinSize={30}
          secondaryMinSize={30}
          secondaryInitialSize={50}
        >
          <div className="relative h-full">
            <SandpackCodeEditor
              style={{ height: "100%" }}
              showTabs
            />
            <CodeEditorChildren />
          </div>

          <SandpackPreview
            style={{ height: "100%" }}
            showNavigator
            showOpenInCodeSandbox={false}
            showOpenNewtab
          />
        </SplitterLayout>
      </SandpackLayout>
    </SandpackProvider>
  );
};

export default CodeEditor;