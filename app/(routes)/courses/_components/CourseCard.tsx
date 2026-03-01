import { ArrowRight, ChartNoAxesColumnIncreasingIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

type CourseProps = {
    id: number;
    title: string;
    desc: string;
    bannerImage: string;
    level: string;
    tags: string;
    editorType: string;
}

const CourseCard = ({id, title, desc, bannerImage, level, tags, editorType}: CourseProps) => {
    return (
        <Link href={`/courses/${id}`}>
            <div className='border bg-[#0F1113] hover:bg-zinc-900 cursor-pointer'>
                <Image
                    src={bannerImage}
                    alt='racoon'
                    width={200}
                    height={120}
                    className='w-full object-cover'
                />

                <div className='p-4'>
                    <h2 className='text-xl font-semibold mb-2'>{title}</h2>
                    <p className='line-clamp-2 text-gray-400'>{desc}</p>

                    <div className='mt-4 flex justify-between items-center'>
                        <h2 className='bg-zinc-800 flex inline-flex items-center gap-2 p-1 px-2'><ChartNoAxesColumnIncreasingIcon />{level}</h2>
                        <ArrowRight />
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default CourseCard