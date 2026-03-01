import Header from '@/app/_components/Header'
import React from 'react'
import UserStatus from './_components/UserStatus'
import LearningJourney from './_components/LearningJourney'
import Footer from '@/app/_components/Footer'
import CourseList from './_components/CourseList'
import ExploreMore from '@/app/_components/ExploreMore'
import InviteFriend from '@/app/_components/InviteFriend'

const page = () => {
  return (
    <div className="relative w-full">
       <Header/> 
       <UserStatus/>
       <LearningJourney />
       <CourseList/>

       <ExploreMore />
       <InviteFriend />
       <Footer/>
    </div>
  )
}

export default page