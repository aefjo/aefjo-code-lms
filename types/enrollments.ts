// types/enrollments.ts

export type Course = {
  id: number;
  title: string;
  desc: string;
  bannerImage: string;
  level: string;
  tags: string;
  editorType: string;
};

export type Enrollment = {
  enrollmentId: number;
  xpEarned: number;
  createdAt: string;

  totalLessons: number;
  completedLessons: number;
  progressPercentage: number;

  course: Course;
};

export type EnrollmentsResponse = {
  success: boolean;
  totalEnrollments: number;
  data: Enrollment[];
};
