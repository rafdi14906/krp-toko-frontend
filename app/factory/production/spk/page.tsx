'use client';

import { FiPlus } from 'react-icons/fi';
import DashboardLayout from '@/layouts/DashboardLayout';
import SpkList from '@/components/factory/production/spk/SpkList';
import Link from 'next/link';
// import { useEffect, useState } from 'react';
// import { authService } from '@/lib/api/auth';
// import { useAuth } from '@/context/AuthContext';
// import { handleApiResponse } from '@/lib/api/apiHelper';

export default function SPKPage() {
  // const { token, refresh } = useAuth()
  // Dummy user role - untuk sementara kita set sebagai 'supervisor'
  const currentUserRole = 'supervisor'; // atau 'operator'
  // const currentUserRole = 'operator'; // atau 'supervisor'

  // const handleRefreshToken = async () => {
  //   console.log(token, token?.access_token)
  //   try {
  //     const response = await authService.refresh(token?.access_token || '');
  //     console.log(response)

  //     const data = await handleApiResponse(response);
  //     refresh(data)
  //   } catch (err) {
  //     console.log('err', err)
  //     throw new Error('Error while refresh token');
  //   }
  // }

  // useEffect(() => {
  //   handleRefreshToken();
  // })


  return (
    <DashboardLayout>
      <div className="bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-100">Manajemen SPK</h1>
          {currentUserRole === 'supervisor' && (
            <Link
              href="/factory/production/spk/create"
              className="bg-[#00a0e9] hover:bg-[#0088cc] text-white py-2 px-4 rounded-md flex items-center"
            >
              <FiPlus className="mr-2" /> Buat SPK Baru
            </Link>
          )}
        </div>
        <SpkList />
      </div>
    </DashboardLayout>
  );
}