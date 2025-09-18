'use client';

import { FiFilter, FiSearch } from 'react-icons/fi';
import SpkTable from './components/SpkTable';
import { useState } from 'react';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function SpkListPage() {
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'in-progress', 'completed'
  const [searchQuery, setSearchQuery] = useState('');

  // Data dummy - nanti diganti dengan API fetch
  const spkData = [
    {
      id: 'SPK-2023-001',
      date: '2023-11-01',
      supervisor: 'Budi Santoso',
      operator: 'Ahmad Fauzi',
      priority: 'high',
      items: [{ name: 'Tape 3M', target: 100, unit: 'ROLL' }],
      status: 'pending',
      progress: 0
    },
    {
      id: 'SPK-2023-002',
      date: '2023-11-02',
      supervisor: 'Budi Santoso',
      operator: 'Maya Indah',
      priority: 'normal',
      items: [{ name: 'Tape 5M', target: 200, unit: 'ROLL' }],
      status: 'in-progress',
      progress: 45
    },
    // ... data lainnya
  ];

  const filteredData = spkData.filter(spk => {
    const matchesFilter =
      filter === 'all' ||
      spk.status === filter ||
      (filter === 'in-progress' && spk.status === 'in-progress');

    const matchesSearch =
      spk.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spk.operator.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h1 className="text-2xl font-bold">Daftar SPK Produksi</h1>

          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Cari SPK/Operator..."
                className="pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="bg-gray-700 border border-gray-600 rounded-md px-4 py-2 focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">Semua Status</option>
              <option value="pending">Belum Diproses</option>
              <option value="in-progress">Sedang Diproses</option>
              <option value="completed">Selesai</option>
            </select>
          </div>
        </div>

        <SpkTable data={filteredData} />
      </div>
    </DashboardLayout>
  );
}