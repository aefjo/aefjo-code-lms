import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Sparkles } from 'lucide-react'
import React from 'react'

const InviteFriend = () => {
  return (
    <div className='relative mt-8 px-30'>
        <div className='bg-[#0F1113] border flex flex-col items-center p-4'>
            <Sparkles size={40} />
            <h2 className='text-2xl'>Every kingdom needs brave warriors.</h2>
            <p>Invite a friend and grow your guild together.</p>
            <div className='flex gap-2 items-center mt-5'>
                <Input placeholder='Enter Invite Email' className='min-w-sm'/>
                <Button variant={'default'} size={'sm'} className='bg-[#6baf45] hover:bg-green-600 text-white cursor-pointer'>Invite</Button>
            </div>
        </div>
    </div>
  )
}

export default InviteFriend