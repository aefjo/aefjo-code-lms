import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { chaptersTable, lessonsTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq, and, lt, gt, asc, desc } from "drizzle-orm";

// export async function GET(req: NextRequest, { params }: { params: Promise<{ lessonslug: string }>}) {
//   try {
//     const { lessonslug } = await params;
//     const lessonSlug = String(lessonslug);

//     const lesson = await db.select().from(lessonsTable)
//     .where(eq(lessonsTable.slug , lessonSlug));

//     return NextResponse.json({ success: true, data: lesson[0] })

//   } catch (error) {
//     console.error("Failed to fetch lesson:", error);
//     return NextResponse.json(
//       { success: false, message: "Failed to fetch courses" },
//       { status: 500 }
//     );
//   }
// }

// export async function GET(req: NextRequest, { params }: { params: Promise<{ lessonslug: string }> }) {
//   try {
//     const { lessonslug } = await params;
//     const lessonSlug = String(lessonslug);

//     const lesson = await db
//       .select()
//       .from(lessonsTable)
//       .where(eq(lessonsTable.slug, lessonslug));

//     if (!lesson.length) {
//       return NextResponse.json({ success: false }, { status: 404 });
//     }

//     const currentLesson = lesson[0];

//     // 🔥 ambil prev
//     const prevLesson = await db
//       .select()
//       .from(lessonsTable)
//       .where(eq(lessonsTable.id, currentLesson.id - 1));

//     // 🔥 ambil next
//     const nextLesson = await db
//       .select()
//       .from(lessonsTable)
//       .where(eq(lessonsTable.id, currentLesson.id + 1));

    

//     return NextResponse.json({
//       success: true,
//       data: currentLesson,
//       prev: prevLesson[0] ?? null,
//       next: nextLesson[0] ?? null,
//     });

//   } catch (error) {
//     console.error("Failed to fetch lesson:", error);
//     return NextResponse.json(
//       { success: false, message: "Failed to fetch courses" },
//       { status: 500 }
//     );
//   }
// }



export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ lessonslug: string }> }
) {
  try {
    const { lessonslug } = await params;

    // 🔥 CURRENT LESSON + COURSE ID
    const lessonResult = await db
      .select({
        id: lessonsTable.id,
        chapterId: lessonsTable.chapterId,
        title: lessonsTable.title,
        desc: lessonsTable.desc,
        slug: lessonsTable.slug,
        task: lessonsTable.task,
        hint: lessonsTable.hint,
        starterCode: lessonsTable.starterCode,
        regex: lessonsTable.regex,
        output: lessonsTable.output,
        xp: lessonsTable.xp,
        editorType: lessonsTable.editorType,
        createdAt: lessonsTable.createdAt,
        courseId: chaptersTable.courseId,
      })
      .from(lessonsTable)
      .leftJoin(
        chaptersTable,
        eq(lessonsTable.chapterId, chaptersTable.id)
      )
      .where(eq(lessonsTable.slug, lessonslug));

    if (!lessonResult.length) {
      return NextResponse.json({ success: false }, { status: 404 });
    }

    const currentLesson = lessonResult[0];

    // 🔥 PREV
    const prevLesson = await db
      .select({
        id: lessonsTable.id,
        chapterId: lessonsTable.chapterId,
        title: lessonsTable.title,
        desc: lessonsTable.desc,
        slug: lessonsTable.slug,
        task: lessonsTable.task,
        hint: lessonsTable.hint,
        starterCode: lessonsTable.starterCode,
        regex: lessonsTable.regex,
        output: lessonsTable.output,
        xp: lessonsTable.xp,
        editorType: lessonsTable.editorType,
        createdAt: lessonsTable.createdAt,
        courseId: chaptersTable.courseId,
      })
      .from(lessonsTable)
      .leftJoin(
        chaptersTable,
        eq(lessonsTable.chapterId, chaptersTable.id)
      )
      .where(
        and(
          eq(lessonsTable.chapterId, currentLesson.chapterId),
          lt(lessonsTable.id, currentLesson.id)
        )
      )
      .orderBy(desc(lessonsTable.id))
      .limit(1);

    // 🔥 NEXT
    const nextLesson = await db
      .select({
        id: lessonsTable.id,
        chapterId: lessonsTable.chapterId,
        title: lessonsTable.title,
        desc: lessonsTable.desc,
        slug: lessonsTable.slug,
        task: lessonsTable.task,
        hint: lessonsTable.hint,
        starterCode: lessonsTable.starterCode,
        regex: lessonsTable.regex,
        output: lessonsTable.output,
        xp: lessonsTable.xp,
        editorType: lessonsTable.editorType,
        createdAt: lessonsTable.createdAt,
        courseId: chaptersTable.courseId,
      })
      .from(lessonsTable)
      .leftJoin(
        chaptersTable,
        eq(lessonsTable.chapterId, chaptersTable.id)
      )
      .where(
        and(
          eq(lessonsTable.chapterId, currentLesson.chapterId),
          gt(lessonsTable.id, currentLesson.id)
        )
      )
      .orderBy(asc(lessonsTable.id))
      .limit(1);

    return NextResponse.json({
      success: true,
      data: currentLesson,
      prev: prevLesson[0] ?? null,
      next: nextLesson[0] ?? null,
    });

  } catch (error) {
    console.error("Failed to fetch lesson:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch lesson" },
      { status: 500 }
    );
  }
}