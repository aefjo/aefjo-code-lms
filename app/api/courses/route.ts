import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { coursesTable } from "@/config/schema";
import { eq, desc, asc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    // Ambil semua course
    const courses = await db.select().from(coursesTable).orderBy(asc(coursesTable.id));

    // Kembalikan response
    return NextResponse.json({
      success: true,
      data: courses
    });
  } catch (err) {
    console.error("Failed to fetch courses:", err);
    return NextResponse.json(
      { success: false, message: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}
