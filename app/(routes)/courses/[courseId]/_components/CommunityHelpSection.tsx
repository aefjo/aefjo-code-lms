import { Button } from '@/components/ui/button'
import React from 'react'

const CommunityHelpSection = () => {
  return (
    <div className='relative mt-8 px-30'>
        <div className='bg-[#0F1113] border flex flex-col items-center p-4'>
            <h2 className='text-2xl'>Need Help?</h2>
            <p>Ask question in ur community?</p>
            <div className='flex gap-2 items-center mt-5'>
                <Button variant={'default'} size={'sm'} className='bg-[#6baf45] text-white cursor-pointer'>Go To Community</Button>
            </div>
        </div>
    </div>
  )
}

export default CommunityHelpSection