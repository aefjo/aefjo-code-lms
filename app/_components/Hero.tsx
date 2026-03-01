'use client'; 

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const Hero = () => {
    return (
        <div className="relative w-full h-screen bg-[url('/assets/hero.gif')] bg-cover inset-0 flex justify-center items-center">

            {/* Overlay gradient gelap dari bawah ke atas */}
            <div className="absolute bottom-0 left-0 right-0 h-150 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none"></div>
            
            <div className='relative flex flex-col items-center'>
                <h2 className='font-bold text-3xl md:text-6xl mb-5 tracking-wider'>Start Your</h2>
                <h2 className='font-bold text-4xl md:text-7xl text-[#6baf45] mb-5 underline tracking-wider' >Coding Quest</h2>
                <p className='text-lg md:text-xl mb-5 tracking-wider'>Beginner-Friendly Courses, Step by Step</p>

                <Link href={'/'}>
                    <Button className='tracking-wider hover:bg-green-600 bg-[#6baf45] text-white text-2xl p-6 cursor-pointer' variant={'default'}>GET STARTED</Button>
                </Link>

            </div>
        </div>
    )
}

export default Hero