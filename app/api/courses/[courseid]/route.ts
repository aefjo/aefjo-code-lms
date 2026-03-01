import { NextRequest, NextResponse } from "next/server"
import { db } from "@/config/db"; // inisialisasi Drizzle
import { coursesTable, chaptersTable, lessonsTable } from "@/config/schema";
import { eq, inArray } from "drizzle-orm"

export async function GET(req: NextRequest, { params }: { params: Promise<{ courseid: string }>}) {
  try {
    const { courseid } = await params;
    const courseId = Number(courseid)

    if (isNaN(courseId)) {
      return NextResponse.json(
        { success: false, message: "Invalid course id" },
        { status: 400 }
      )
    }

    // Ambil course
    const course = await db
      .select()
      .from(coursesTable)
      .where(eq(coursesTable.id, courseId))

    if (course.length === 0) {
      return NextResponse.json(
        { success: false, message: "Course not found" },
        { status: 404 }
      )
    }

    // Ambil chapters
    const courseChapters = await db
      .select()
      .from(chaptersTable)
      .where(eq(chaptersTable.courseId, courseId))
      .orderBy(chaptersTable.createdAt)

    // Ambil semua lessons yang berkaitan dengan chapters ini (chapterId IN [...])
    const chapterIds = courseChapters.map((ch) => ch.id)

    let lessonsByChapter: Record<number, any[]> = {}

    if (chapterIds.length > 0) {
      const lessonsData = await db
        .select()
        .from(lessonsTable)
        .where(inArray(lessonsTable.chapterId, chapterIds))
        .orderBy(lessonsTable.createdAt)

      // Kelompokkan lessons berdasarkan chapterId
      lessonsByChapter = lessonsData.reduce((acc, lesson) => {
        if (!acc[lesson.chapterId]) acc[lesson.chapterId] = []
        acc[lesson.chapterId].push(lesson)
        return acc
      }, {} as Record<number, typeof lessonsData>)
    }

    // Gabungkan lessons ke masing-masing chapter
    const chaptersWithLessons = courseChapters.map((chapter) => ({
      ...chapter,
      lessons: lessonsByChapter[chapter.id] ?? [],
    }))

    // Gabungkan ke course
    const result = {
      ...course[0],
      chapters: chaptersWithLessons,
    }

    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    )
  }
}