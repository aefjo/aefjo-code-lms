import { db } from "@/config/db";
import { lessonsTable } from "@/config/schema";
import { NextRequest, NextResponse } from "next/server";

export const DATA = [
  {
    id: 1,
    chapterId: 1,
    title: "Apa itu HTML?",
    desc: "Mengenal HTML dan fungsinya dalam pembuatan halaman web.",
    slug: "apa-itu-html",
    task: "Buat halaman HTML sederhana dengan heading dan paragraf.",
    hint: "Gunakan tag <h1> untuk heading dan <p> untuk paragraf.",
    starterCode: {
      html: "<!-- Mulai di sini -->\n"
    },
    regex: "<h1>.*<\\/h1>.*<p>.*<\\/p>",
    output: "Heading dan paragraf tampil di halaman.",
    xp: 10,
    createdAt: new Date("2026-02-02T08:00:00Z"),
  },
  {
    id: 2,
    chapterId: 1,
    title: "Struktur Dasar HTML",
    desc: "Belajar tag dasar seperti <html>, <head>, dan <body>.",
    slug: "struktur-dasar-html",
    task: "Buat struktur halaman HTML lengkap dengan head dan body.",
    hint: "Jangan lupa tag <title> di dalam <head>.",
    starterCode: {
      html: "<!-- Mulai di sini -->\n"
    },
    regex: "<html>.*<head>.*<title>.*<\\/title>.*<\\/head>.*<body>.*<\\/body>.*<\\/html>",
    output: "Halaman dengan struktur HTML dasar lengkap.",
    xp: 15,
    createdAt: new Date("2026-02-03T08:00:00Z"),
  },
  {
    id: 3,
    chapterId: 2,
    title: "Heading dan Paragraf",
    desc: "Memahami penggunaan tag heading dan paragraf dalam HTML.",
    slug: "heading-dan-paragraf",
    task: "Buat beberapa heading dari h1 sampai h3 dan paragraf di bawahnya.",
    hint: "Gunakan tag <h1> sampai <h3> dan <p>.",
    starterCode: {
      html: "<!-- Mulai di sini -->\n"
    },
    regex: "<h[1-3]>.*<\\/h[1-3]>.*<p>.*<\\/p>",
    output: "Heading dan paragraf tampil sesuai urutan.",
    xp: 12,
    createdAt: new Date("2026-02-04T08:00:00Z"),
  },
  {
    id: 4,
    chapterId: 2,
    title: "Link dan Gambar",
    desc: "Belajar cara menambahkan hyperlink dan gambar ke halaman.",
    slug: "link-dan-gambar",
    task: "Tambahkan link ke halaman lain dan gambar di bawahnya.",
    hint: "Gunakan tag <a> untuk link dan <img> untuk gambar.",
    starterCode: {
      html: "<!-- Mulai di sini -->\n"
    },
    regex: "<a href=.*>.*<\\/a>.*<img src=.*>",
    output: "Link dan gambar tampil di halaman.",
    xp: 14,
    createdAt: new Date("2026-02-05T08:00:00Z"),
  },
  {
    id: 5,
    chapterId: 3,
    title: "Selector CSS Dasar",
    desc: "Memahami cara menggunakan selector CSS dasar.",
    slug: "selector-css-dasar",
    task: "Buat style untuk paragraf dan heading menggunakan selector CSS.",
    hint: "Gunakan tag <style> atau file CSS terpisah.",
    starterCode: {
      html: "<!-- Mulai di sini -->\n<style>\n/* CSS di sini */\n</style>"
    },
    regex: "p\\s*\\{.*\\}.*h1\\s*\\{.*\\}",
    output: "Paragraf dan heading diberi style CSS.",
    xp: 15,
    createdAt: new Date("2026-02-06T08:00:00Z"),
  },
]

export async function GET(req: NextRequest) {

    for (const item of DATA) {
        await db.insert(lessonsTable).values({
            chapterId: item?.chapterId,
            title: item?.title,
            desc: item?.desc,
            slug: item?.slug,
            task: item?.task,
            hint: item?.hint,
            starterCode: item?.starterCode,
            regex: item?.regex,
            output: item?.output,
            xp: item?.xp
        });
    }


    return NextResponse.json('Success');

}