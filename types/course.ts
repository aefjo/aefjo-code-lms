export type Lesson = {
  id: number;
  chapterId: number;
  title: string;
  desc: string | null;
  slug: string;
  task: string | null;
  hint: string | null;
  starterCode: any; // karena json
  regex: string | null;
  output: string | null;
  xp: number;
  createdAt: string;
};

export type Chapter = {
  id: number;
  courseId: number;
  title: string;
  desc: string | null;
  createdAt: string;
  lessons: Lesson[];
};

export type Course = {
  id: number;
  title: string;
  desc: string;
  bannerImage: string | null;
  level: string | null;
  tags: string | null;
  editorType: string | null;
  createdAt: string;
  chapters: Chapter[];
};
