import { NextRequest, NextResponse } from "next/server"
import { db } from "@/config/db"; // inisialisasi Drizzle
import { coursesTable, chaptersTable, lessonsTable, userProgressTable } from "@/config/schema";
import { eq, inArray } from "drizzle-orm"
import { currentUser } from "@clerk/nextjs/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ courseid: string }>}) {
  try {
    const { courseid } = await params;
    const courseId = Number(courseid)
    const user = await currentUser();
    

    if (isNaN(courseId)) {
      return NextResponse.json(
        { success: false, message: "Invalid course id" },
        { status: 400 }
      )
    }
    

     return NextResponse.json({
      success: true,
      data: courseId
    });

  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    )
  }
}