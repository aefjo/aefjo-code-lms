import React from 'react'
import { SignUp } from '@clerk/nextjs'
import Header from '@/app/_components/Header'

const page = () => {
  return (
    <div className='relative w-full'>
        <Header/>
        <div className='relative w-full h-screen flex justify-center items-center'>
            <SignUp/>
        </div>
    </div>
  )
}

export default page