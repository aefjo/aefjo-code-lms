import Header from '@/app/_components/Header'
import React from 'react'
import CourseList from './_components/CourseList'
import Footer from '@/app/_components/Footer'



const page = () => {
  return (
    <div className="relative w-full">
       <Header/> 

       <div className="relative w-full h-[480px] bg-[url('/assets/cozy-bg.gif')] bg-cover flex justify-center items-center">
            <h2 className='font-bold text-7xl '>AEFJO <span className='text-[#6baf45]'>CODE</span></h2>
       
            <div className="absolute bottom-0 left-0 right-0 h-50 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none"></div>
       </div>

       <CourseList/>
       <Footer/>
    </div>
  )
}

export default page