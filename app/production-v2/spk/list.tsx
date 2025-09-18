'use client';

import { getSPKList } from '@/services/spk';
import SPKCard from '../components/SPKCard';
import { FiPlus } from 'react-icons/ffi';
import Link from 'next/link';

export default async function SPKListPage() {
  const spkList = await getSPKList(); // Will be replaced with real API call

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Daftar SPK</h1>
        <Link
          href="/production-v2/spk/create"
          className="flex items-center px-4 py-2 bg-[#00a0e9] rounded-md hover:bg-[#0088cc]"
        >
          <FiPlus className="mr-2" /> Buat SPK Baru
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {spkList.map((spk) => (
          <SPKCard key={spk.id} spk={spk} />
        ))}
      </div>
    </div>
  );
}