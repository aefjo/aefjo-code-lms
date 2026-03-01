import { db } from "@/config/db";
import { coursesTable } from "@/config/schema";
import { NextRequest, NextResponse } from "next/server";

const DATA = [
    {
        id: 1,
        title: "HTML Basics",
        desc: "Belajar dasar-dasar HTML, membuat struktur halaman web yang sederhana.",
        bannerImage: "/images/html.jpg",
        level: "Beginner",
        tags: "html,frontend,web",
        editorType: "vanilla",
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        title: "CSS Fundamentals",
        desc: "Belajar CSS untuk styling halaman web, termasuk Flexbox dan Grid.",
        bannerImage: "/images/css.jpg",
        level: "Beginner",
        tags: "css,frontend,web,design",
        editorType: "vanilla",
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        title: "JavaScript Essentials",
        desc: "Menguasai dasar-dasar JavaScript untuk membuat halaman web interaktif.",
        bannerImage: "/images/javascript.jpg",
        level: "Beginner",
        tags: "javascript,frontend,web",
        editorType: "vanilla",
        createdAt: new Date().toISOString()
    },
    {
        id: 4,
        title: "React Basics",
        desc: "Belajar React dari awal: komponen, state, dan props.",
        bannerImage: "/images/react.jpg",
        level: "Intermediate",
        tags: "react,javascript,frontend",
        editorType: "react",
        createdAt: new Date().toISOString()
    },
    {
        id: 5,
        title: "Vue 3 Fundamentals",
        desc: "Belajar Vue 3 dengan Composition API dan reactive state.",
        bannerImage: "/images/vue.jpg",
        level: "Intermediate",
        tags: "vue,javascript,frontend",
        editorType: "vue",
        createdAt: new Date().toISOString()
    },
    {
        id: 6,
        title: "TypeScript Basics",
        desc: "Belajar TypeScript untuk menambahkan tipe pada JavaScript.",
        bannerImage: "/images/typescript.jpg",
        level: "Intermediate",
        tags: "typescript,javascript,frontend",
        editorType: "typescript",
        createdAt: new Date().toISOString()
    }
];

export async function GET(req: NextRequest) {

    for (const item of DATA) {
        await db.insert(coursesTable).values({
            title: item?.title,
            desc: item?.desc,
            bannerImage: item?.bannerImage,
            level: item?.level,
            tags: item?.tags,
            editorType: item?.editorType,
            createdAt: new Date(item.createdAt)
        });
    }


    return NextResponse.json('Success');

}