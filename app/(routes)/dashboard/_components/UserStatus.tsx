'use client';

import { UserDetailContext } from '@/context/UserDetailContext';
import { useUser } from '@clerk/nextjs';
import { Calendar, Flame, Star, Trophy, User } from 'lucide-react';
import React, { useContext } from 'react';
import { Skeleton } from '@/components/ui/skeleton'; // pastikan ini ada

const UserStatus = () => {
  const { user } = useUser();
  const { userDetail } = useContext(UserDetailContext);

  const loading = !user || !userDetail;

  // format tanggal: 16 Februari 2026
  function formatDate(dateString?: string) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  }

  // hitung berapa hari / bulan / tahun yang lalu
  function timeAgo(dateString?: string) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Hari ini";
    if (diffDays === 1) return "Kemarin";
    if (diffDays < 30) return `${diffDays} hari yang lalu`;

    const diffMonths = Math.floor(diffDays / 30);
    if (diffMonths < 12) return `${diffMonths} bulan yang lalu`;

    const diffYears = Math.floor(diffMonths / 12);
    return `${diffYears} tahun yang lalu`;
  }

  return (
    <div className='relative px-30 mt-16'>
      <div className='mb-3'>
        <h1 className='text-2xl mb-2 font-semibold'>
          {loading ? <Skeleton className="w-48 h-8" /> : 'Dashboard'}
        </h1>
        <div className='text-gray-500 text-xl flex items-center gap-1'>
          {loading ? (
            <Skeleton className="w-96 h-6" />
          ) : (
            <>
              Welcome back <span className='text-[#6baf45]'>{user?.fullName}</span>! your coding is on fire! <Flame color='#DC143C' />
            </>
          )}
        </div>
      </div>

      <div className='grid grid-cols-4 gap-6'>
        {/* Nama User */}
        <div className='flex gap-3 items-center border bg-[#0F1113] rounded-xl p-4'>
          <User width={50} height={50} color='#6baf45' />
          <div>
            <h2 className='text-2xl font-game'>
              {loading ? <Skeleton className="w-32 h-6" /> : user?.fullName}
            </h2>
            <p className='font-game text-xl text-gray-500'>Name</p>
          </div>
        </div>

        {/* Total Rewards */}
        <div className='flex gap-3 items-center border bg-[#0F1113] rounded-xl p-4'>
          <Star width={50} height={50} color='#6baf45' />
          <div>
            <h2 className='text-2xl font-game'>
              {loading ? <Skeleton className="w-16 h-6" /> : userDetail?.points ?? 0}
            </h2>
            <p className='font-game text-xl text-gray-500'>Total Rewards</p>
          </div>
        </div>

        {/* Completed */}
        <div className='flex gap-3 items-center border bg-[#0F1113] rounded-xl p-4'>
          <Trophy width={50} height={50} color='#6baf45' />
          <div>
            <h2 className='text-2xl font-game'>
              {loading ? <Skeleton className="w-16 h-6" /> : 0}
            </h2>
            <p className='font-game text-xl text-gray-500'>Completed</p>
          </div>
        </div>

        {/* Member Since */}
        <div className='flex gap-3 items-center border bg-[#0F1113] rounded-xl p-4'>
          <Calendar width={50} height={50} color='#6baf45' />
          <div>
            <h2 className='text-2xl font-game'>
              {loading ? <Skeleton className="w-32 h-6" /> : timeAgo(userDetail?.created_at)}
            </h2>
            <p className='font-game text-xl text-gray-500'>Member Since</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserStatus;