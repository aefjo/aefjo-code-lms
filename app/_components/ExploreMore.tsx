import { Code2, TrendingUp, Unlock, Wrench } from 'lucide-react'
import React from 'react'

const ExplorMoreOptions = [
    {
        id: 1,
        title: 'Build & Customize',
        desc: 'Start from templates and transform them into your own creation.',
        icon: <Wrench width={30} height={30} className='mb-3' />
    },
    {
        id: 2,
        title: 'Learn by Doing',
        desc: 'Practice directly in the browser with interactive challenges.',
        icon: <Code2 width={30} height={30} className='mb-3' />
    },
    {
        id: 3,
        title: 'Track Your Progress',
        desc: 'Monitor your growth and level up your skills step by step.',
        icon: <TrendingUp width={30} height={30} className='mb-3' />
    },
    {
        id: 4,
        title: 'Explore Apps',
        desc: 'Grow your skills through hands-on coding challenges.',
        icon: <Unlock width={30} height={30} className='mb-3' />
    },
]

const ExploreMore = () => {
    return (
        <div className='relative mt-8 px-30'>
            <div className='mb-3 '>
                <h2 className='text-2xl mb-2 font-semibold'>Keep Building</h2>
            </div>

            <div className='grid grid-cols-4 gap-5'>
                {
                    ExplorMoreOptions.map((option, index) => (
                        <div key={index} className='border bg-[#0F1113] p-4 border'>
                            {option.icon}
                            <h2 className='font-medium text-xl mb-3'>{option.title}</h2>
                            <p className='text-gray-400'>{option.desc}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default ExploreMore