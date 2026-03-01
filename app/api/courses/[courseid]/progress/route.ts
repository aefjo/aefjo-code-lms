import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { lessonsTable, userProgressTable, chaptersTable } from "@/config/schema";
import { eq } from "drizzle-orm";
import { currentUser } from "@clerk/nextjs/server";

export async function GET(
    req: NextRequest, { params }: { params: Promise<{ courseid: string }> }
) {

    const { courseid } = await params;
    const courseId = Number(courseid)
    try {
        const user = await currentUser();
        if (!user) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        if (isNaN(courseId)) {
            return NextResponse.json(
                { success: false, message: "Invalid courseId" },
                { status: 400 }
            );
        }

        // 🔹 Ambil semua lesson di course
        const lessonsInCourse = await db
            .select({
                id: lessonsTable.id,
                xp: lessonsTable.xp
            })
            .from(lessonsTable)
            .leftJoin(chaptersTable, eq(lessonsTable.chapterId, chaptersTable.id))
            .where(eq(chaptersTable.courseId, courseId));

        const totalLessons = lessonsInCourse.length;
        const totalXP = lessonsInCourse.reduce((acc, l) => acc + (l.xp ?? 0), 0);

        // 🔹 Ambil lesson yang sudah user kerjakan
        const completedLessonsQuery = await db
            .select({
                id: lessonsTable.id,
                xp: lessonsTable.xp
            })
            .from(userProgressTable)
            .leftJoin(lessonsTable, eq(userProgressTable.lessonId, lessonsTable.id))
            .leftJoin(chaptersTable, eq(lessonsTable.chapterId, chaptersTable.id))
            .where(eq(userProgressTable.userId, Number(user.id)))
            //@ts-ignore
            .where(eq(chaptersTable.courseId, courseId));

        const completedLessons = completedLessonsQuery.length;
        //@ts-ignore
        const earnedXP = completedLessonsQuery.reduce((acc, l) => acc + (l.xp ?? 0), 0);

        return NextResponse.json({
            success: true,
            data: {
                totalLessons,
                completedLessons,
                totalXP,
                earnedXP
            }
        });
    } catch (error) {
        console.error("Failed to fetch course progress:", error);
        return NextResponse.json(
            { success: false, message: "Failed to fetch progress" },
            { status: 500 }
        );
    }
}