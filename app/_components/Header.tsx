'use client';

import React, { useEffect, useState } from 'react'
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { UserButton, useUser } from '@clerk/nextjs'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { CreditCard } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Course } from '@/types/enrollments';
import axios from 'axios';
import { Skeleton } from '@/components/ui/skeleton';

const courses = [
    {
        id: 1,
        name: 'HTML',
        desc: 'Learn the fundamentals of HTML and build the structure of modern web pages',
        path: '/course/1/detail',
    },
    {
        id: 2,
        name: 'CSS',
        desc: 'Master CSS to style websites, create layouts, and build responsive designs',
        path: '/course/2/detail',
    },
    {
        id: 3,
        name: 'React',
        desc: 'Learn React basics to build interactive and component-based user interfaces',
        path: '/course/3/detail',
    },
    {
        id: 4,
        name: 'React Advanced',
        desc: 'Deep dive into advanced React concepts like hooks, context, performance, and patterns',
        path: '/course/4/detail',
    },
    {
        id: 5,
        name: 'Python',
        desc: 'Learn Python programming for automation, data processing, and backend development',
        path: '/course/5/detail',
    },
]

const Header = () => {
    const { user, isLoaded } = useUser(); // <--- isLoaded ditambahkan

    const [loading, setLoading] = useState(false);
    const [courseList, setCourseList] = useState<Course[]>([]);

    useEffect(() => {
        GetAllCourses();
    }, []);

    const GetAllCourses = async () => {
        try {
            setLoading(true);
            const result = await axios.get('/api/courses');
            // setCourseList(result.data.data);
            setCourseList(Array.isArray(result.data?.data) ? result.data.data : []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false)
        }
    }

    const skeletonCount = 5;

    // Tunda render tombol user sampai user selesai load
    if (!isLoaded) {
        return (
            <div className='relative z-50 w-full flex justify-between items-center py-4 px-30 bg-[#0F1113]'>
                {/* LOGO */}
                <Link href={'/'} className='relative flex gap-2 items-center'>
                    <Image src={'/assets/coding.png'} alt='coding' width={40} height={40} />
                    <h2 className='font-bold text-2xl '>AEFJO <span className='text-[#6baf45]'>CODE</span></h2>
                </Link>

                {/* Skeleton untuk tombol user */}
                <div className='flex gap-4 items-center'>
                    <Skeleton className="w-24 h-10 rounded-lg" />
                    <Skeleton className="w-10 h-10 rounded-full" />
                </div>
            </div>
        )
    }

    return (
        <div className='relative z-50 w-full flex justify-between items-center py-4 px-30 bg-[#0F1113]'>
            {/* LOGO */}
            <Link href={'/'} className='relative flex gap-2 items-center'>
                <Image src={'/assets/coding.png'} alt='coding' width={40} height={40} />
                <h2 className='font-bold text-2xl '>AEFJO <span className='text-[#6baf45]'>CODE</span></h2>
            </Link>

            <NavigationMenu>
                <NavigationMenuList className='gap-6'>
                    <NavigationMenuItem>
                        <NavigationMenuLink asChild>
                            <Link href={'/'} className='tracking-wider'>About</Link>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger className='tracking-wider'>Courses</NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <ul className='grid md:grid-cols-2 gap-2 sm:w-[400px] md:w-[500px] lg:w-[600px]'>
                                {loading
                                    ? Array.from({ length: skeletonCount }).map((_, idx) => (
                                        <div key={idx} className='p-2 rounded-xl bg-gray-700 animate-pulse h-16 w-full' />
                                    ))
                                    : courseList?.map((course, index) => (
                                        <Link href={`/courses/${course.id}`} key={index}>
                                            <div className='p-2 hover:bg-accent rounded-xl cursor-pointer'>
                                                <h2 className='font-medium'>{course.title}</h2>
                                                <p className='text-sm text-gray-500'>{course.desc}</p>
                                            </div>
                                        </Link>
                                    ))
                                }
                            </ul>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink asChild>
                            <Link href={'/courses'} className='tracking-wider'>Projects</Link>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink asChild>
                            <Link href={'/'} className='tracking-wider'>Pricing</Link>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink asChild>
                            <Link href={'/'} className='tracking-wider'>Contact Us</Link>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>

            <div className='relative flex gap-4 items-center'>
                {!user ? (
                    <Link href={'/sign-in'}>
                        <Button className='cursor-pointer bg-[#6baf45] text-white tracking-wider hover:bg-green-600' size={'sm'}>Sign Up</Button>
                    </Link>
                ) : (
                    <>
                        {/* <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className="relative">
                                        <Link href={'/'}>
                                            <Button className="flex items-center gap-2 px-6 py-3 text-white cursor-pointer " variant={'ghost'} size={'sm'}>
                                                <CreditCard size={20} />
                                                Upgrade to Pro
                                                <Badge
                                                    variant="destructive"
                                                    className="absolute -top-2 -right-2 animate-bounce"
                                                >
                                                    !
                                                </Badge>
                                            </Button>
                                        </Link>
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent side="top">
                                    Unlock premium features, exclusive levels, and more!
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider> */}
                        <Link href={'/dashboard'}>
                            <Button className='cursor-pointer bg-[#6baf45] text-white tracking-wider hover:bg-green-600' size={'sm'}>Dashboard</Button>
                        </Link>
                        <UserButton />
                    </>
                )}
            </div>
        </div>
    )
}

export default Header;