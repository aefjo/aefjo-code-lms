import { db } from "@/config/db";
import { chaptersTable } from "@/config/schema";
import { NextRequest, NextResponse } from "next/server";

export const DATA = [
  {
    id: 1,
    courseId: 1,
    title: "Pengenalan HTML",
    desc: "Mempelajari dasar-dasar HTML dan struktur dokumen.",
    createdAt: new Date("2026-02-01T10:00:00Z"),
  },
  {
    id: 2,
    courseId: 1,
    title: "Elemen Dasar HTML",
    desc: "Belajar tag-tag dasar seperti heading, paragraf, dan link.",
    createdAt: new Date("2026-02-02T10:00:00Z"),
  },
  {
    id: 3,
    courseId: 1,
    title: "Dasar CSS",
    desc: "Mengenal styling dasar menggunakan CSS.",
    createdAt: new Date("2026-02-03T10:00:00Z"),
  },
  {
    id: 4,
    courseId: 1,
    title: "Box Model",
    desc: "Memahami box model dalam CSS dan layout halaman.",
    createdAt: new Date("2026-02-04T10:00:00Z"),
  },
  {
    id: 5,
    courseId: 1,
    title: "Pengantar JavaScript",
    desc: "Mempelajari konsep dasar JavaScript dan sintaksnya.",
    createdAt: new Date("2026-02-05T10:00:00Z"),
  },
];

export async function GET(req: NextRequest) {

    for (const item of DATA) {
        await db.insert(chaptersTable).values({
            courseId: item.courseId,
            title: item.title,
            desc: item.desc,
        });
    }


    return NextResponse.json('Success');

}