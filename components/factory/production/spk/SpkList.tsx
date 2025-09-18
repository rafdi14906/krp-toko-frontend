'use client';
import { useEffect, useState } from 'react';
import { FiFilter } from 'react-icons/fi';
import SpkCard from './SpkCard';
import { dummySpkList } from '@/lib/factory/production/dummyData-spk';
import { SPKCardList, SPKCardType, SPKStatus } from '@/types/factory/production/spk';
import { spkService } from '@/lib/api/factory/production/spk';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { WorkOrder, WorkOrderStatus } from '@/types/factory/production/spk/work-order';

export default function SpkList() {
  const [filter, setFilter] = useState<WorkOrderStatus | 'all'>('all');
  const route = useRouter();

  const [spkList, setSpkList] = useState<WorkOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    length: 10,
    totalItems: 0,
    totalPages: 1
  });

  const { token, logout } = useAuth()

  const fetchSpkList = async () => {
    console.log('fetchSpkList token', token)
    if (!token?.access_token) {
      logout();
      route.push('/login')
    }

    setLoading(true);
    try {
      const params: SPKCardList = {
        page: pagination.page,
        length: pagination.length,
      };

      const response = await spkService.getCardList(params, token?.access_token || '');

      if (response.data) {
        setSpkList(response.data);
      }

    } catch (err) {
      setError('An unexpected error occurred');
      console.error('Error fetching SPK list:', err);
    } finally {
      setLoading(false);
    }
  };

  const statuses: (WorkOrderStatus | 'all')[] = ['all', 'pending', 'in_progress', 'completed', 'cancelled'];

  const filteredSPK = filter === 'all'
    ? spkList
    : spkList.filter(spk => spk.status === filter);

  useEffect(() => {
    fetchSpkList()
  }, [])

  return (
    <div>
      <div className="flex items-center mb-4">
        <FiFilter className="text-gray-400 mr-2" />
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {statuses.map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`cursor-pointer px-3 py-1 rounded-full text-sm whitespace-nowrap ${filter === status
                  ? 'bg-[#00a0e9] text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
            >
              {status === 'all' ? 'SEMUA' : status.split('_').join(' ').toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSPK.map(spk => (
          <SpkCard key={spk.id} spk={spk} />
        ))}
      </div>
    </div>
  );
}