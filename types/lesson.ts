// export type Lesson = {
//   id: number;
//   chapterId: number;
//   title: string;
//   desc: string;
//   slug: string;
//   task: string;
//   hint: string;
//   starterCode: {
//     html: string;
//   };
//   regex: string;
//   output: string;
//   xp: number;
//   editorType: string;
//   createdAt: string; // atau Date kalau kamu parsing jadi Date
// };


// export type Lesson = {
//   id: number;
//   chapterId: number;
//   title: string;
//   desc: string;
//   slug: string;
//   task: string;
//   hint: string;
//   starterCode: {
//     html: string;
//   };
//   regex: string;
//   output: string;
//   xp: number;
//   editorType: string | null;
//   createdAt: string;
// };

// export type LessonResponse = {
//   success: boolean;
//   data: Lesson;
//   prev: Lesson | null;
//   next: Lesson | null;
// };

export type Lesson = {
  id: number;
  chapterId: number;
  courseId: number; // 🔥 TAMBAHAN
  title: string;
  desc: string;
  slug: string;
  task: string;
  hint: string;
  starterCode: {
    html: string;
  };
  regex: string;
  output: string;
  xp: number;
  editorType: string | null;
  createdAt: string;
};

export type LessonResponse = {
  success: boolean;
  data: Lesson;
  prev: Lesson | null;
  next: Lesson | null;
};