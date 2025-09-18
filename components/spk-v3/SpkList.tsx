'use client';
import { useState } from 'react';
import { FiFilter } from 'react-icons/fi';
import SpkCard from './SpkCard';
import SpkStatusBadge from './SpkStatusBadge';
import { dummySpkList } from '@/lib/dummyData-v3';
import { SPKStatus } from '@/types/spk-v3';

export default function SpkList() {
  const [filter, setFilter] = useState<SPKStatus | 'ALL'>('ALL');
  const statuses: (SPKStatus | 'ALL')[] = ['ALL', 'PENDING', 'IN_PROGRESS', 'COMPLETED'];

  const filteredSPK = filter === 'ALL' 
    ? dummySpkList 
    : dummySpkList.filter(spk => spk.status === filter);

  return (
    <div>
      <div className="flex items-center mb-4">
        <FiFilter className="text-gray-400 mr-2" />
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {statuses.map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
                filter === status
                  ? 'bg-[#00a0e9] text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {status === 'ALL' ? 'Semua' : status.split('_').join(' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSPK.map(spk => (
          <SpkCard key={spk.id} spk={spk} />
        ))}
      </div>

      {filteredSPK.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          Tidak ada SPK dengan status ini
        </div>
      )}
    </div>
  );
}