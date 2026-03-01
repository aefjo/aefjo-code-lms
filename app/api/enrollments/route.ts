import { NextResponse } from "next/server";
import { db } from "@/config/db";
import {
  enrollmentsTable,
  coursesTable,
  lessonsTable,
  chaptersTable,
  userProgressTable,
  usersTable
} from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq, and, count } from "drizzle-orm";

export async function GET() {
  try {
    const clerkUser = await currentUser();

    if (!clerkUser) {
      return NextResponse.json(
        { success: false, message: "User not authenticated" },
        { status: 401 }
      );
    }

    const email = clerkUser.primaryEmailAddress?.emailAddress;

    // 1️⃣ Ambil user dari DB berdasarkan email
    const dbUser = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email!));

    if (!dbUser.length) {
      return NextResponse.json(
        { success: false, message: "User not found in DB" },
        { status: 404 }
      );
    }

    const userId = dbUser[0].id;

    // 2️⃣ Ambil semua enrollment + course
    const enrollments = await db
      .select({
        enrollmentId: enrollmentsTable.id,
        xpEarned: enrollmentsTable.xpEarned,
        createdAt: enrollmentsTable.createdAt,
        courseId: enrollmentsTable.courseId,
        course: {
          id: coursesTable.id,
          title: coursesTable.title,
          desc: coursesTable.desc,
          bannerImage: coursesTable.bannerImage,
          level: coursesTable.level,
          tags: coursesTable.tags,
          editorType: coursesTable.editorType
        }
      })
      .from(enrollmentsTable)
      .leftJoin(
        coursesTable,
        eq(enrollmentsTable.courseId, coursesTable.id)
      )
      .where(eq(enrollmentsTable.userId, userId));

    const results = [];

    for (const enrollment of enrollments) {

      // 3️⃣ Hitung total lesson dalam course
      const totalLessonsResult = await db
        .select({ total: count() })
        .from(lessonsTable)
        .leftJoin(
          chaptersTable,
          eq(lessonsTable.chapterId, chaptersTable.id)
        )
        .where(eq(chaptersTable.courseId, enrollment.courseId));

      const totalLessons = Number(totalLessonsResult[0]?.total ?? 0);

      // 4️⃣ Hitung lesson yang sudah dikerjakan user dalam course ini
      const completedLessonsResult = await db
        .select({ total: count() })
        .from(userProgressTable)
        .leftJoin(
          lessonsTable,
          eq(userProgressTable.lessonId, lessonsTable.id)
        )
        .leftJoin(
          chaptersTable,
          eq(lessonsTable.chapterId, chaptersTable.id)
        )
        .where(
          and(
            eq(userProgressTable.userId, userId),
            eq(chaptersTable.courseId, enrollment.courseId)
          )
        );

      const completedLessons = Number(completedLessonsResult[0]?.total ?? 0);

      const progressPercentage =
        totalLessons === 0
          ? 0
          : Math.round((completedLessons / totalLessons) * 100);

      results.push({
        enrollmentId: enrollment.enrollmentId,
        xpEarned: enrollment.xpEarned,
        createdAt: enrollment.createdAt,
        totalLessons,
        completedLessons,
        progressPercentage,
        course: enrollment.course
      });
    }

    return NextResponse.json({
      success: true,
      totalEnrollments: enrollments.length,
      data: results
    });

  } catch (err) {
    console.error("Failed to fetch enrollments with progress:", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}



// import { NextResponse } from "next/server";
// import { db } from "@/config/db";
// import { enrollmentsTable, coursesTable } from "@/config/schema";
// import { currentUser } from "@clerk/nextjs/server";
// import { eq } from "drizzle-orm";

// export async function GET() {
//   try {
//     const user = await currentUser();

//     if (!user) {
//       return NextResponse.json(
//         { success: false, message: "User not authenticated" },
//         { status: 401 }
//       );
//     }

//     // Ambil semua enrollments user beserta detail course
//     const enrollmentsWithCourse = await db
//       .select({
//         enrollmentId: enrollmentsTable.id,
//         xpEarned: enrollmentsTable.xpEarned,
//         createdAt: enrollmentsTable.createdAt,
//         course: {
//           id: coursesTable.id,
//           title: coursesTable.title,
//           desc: coursesTable.desc,
//           bannerImage: coursesTable.bannerImage,
//           level: coursesTable.level,
//           tags: coursesTable.tags,
//           editorType: coursesTable.editorType
//         }
//       })
//       .from(enrollmentsTable)
//       .leftJoin(
//         coursesTable,
//         eq(enrollmentsTable.courseId, coursesTable.id)
//       )
//       //@ts-ignore
//       .where(eq(enrollmentsTable.emailUser, user?.primaryEmailAddress?.emailAddress));

//     return NextResponse.json({
//       success: true,
//       data: enrollmentsWithCourse
//     });
    
//   } catch (err) {
//     console.error("Failed to fetch enrollments with courses:", err);
//     return NextResponse.json(
//       { success: false, message: "Failed to fetch enrollments with courses" },
//       { status: 500 }
//     );
//   }
// }
