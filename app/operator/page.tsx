'use client';
import { useState } from 'react';
import { FiPackage, FiUser, FiCalendar, FiFlag, FiPlay } from 'react-icons/fi';
import Link from 'next/link';

export default function OperatorDashboard() {
  // Data dummy
  const [currentSpk, setCurrentSpk] = useState({
    id: 'SPK-2023-001',
    number: 'SPK-2023-001',
    date: '2023-11-15',
    supervisor: 'Budi Santoso',
    priority: 'high',
    items: [
      { name: 'Tape 3M', target: 100, unit: 'ROLL', type: 'Finish Good' }
    ],
    progress: 35,
    status: 'IN_PROGRESS'
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard Operator</h1>
      
      {currentSpk ? (
        <div className="bg-gray-700 p-6 rounded-lg shadow">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-medium flex items-center">
              <FiPackage className="mr-2 text-[#00a0e9]" />
              SPK Aktif: {currentSpk.number}
            </h2>
            <span className="bg-[#00a0e9]/20 text-[#00a0e9] px-3 py-1 rounded-full text-sm">
              Sedang Berjalan
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center space-x-3">
              <FiCalendar className="text-[#00a0e9] text-xl" />
              <div>
                <p className="text-sm text-gray-400">Tanggal</p>
                <p>{new Date(currentSpk.date).toLocaleDateString('id-ID')}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FiFlag className="text-[#00a0e9] text-xl" />
              <div>
                <p className="text-sm text-gray-400">Prioritas</p>
                <p className="capitalize">{currentSpk.priority}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FiUser className="text-[#00a0e9] text-xl" />
              <div>
                <p className="text-sm text-gray-400">Supervisor</p>
                <p>{currentSpk.supervisor}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between text-sm mb-1">
              <span>Progress Produksi</span>
              <span>{currentSpk.progress}%</span>
            </div>
            <div className="w-full bg-gray-600 rounded-full h-2.5">
              <div 
                className="h-2.5 rounded-full bg-[#00a0e9]" 
                style={{ width: `${currentSpk.progress}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-medium mb-2">Item Produksi</h3>
            <div className="bg-gray-800 rounded-md p-4">
              {currentSpk.items.map((item, index) => (
                <div key={index} className="flex justify-between py-2 border-b border-gray-700 last:border-0">
                  <div>
                    <p>{item.name}</p>
                    <p className="text-sm text-gray-400">{item.type}</p>
                  </div>
                  <div className="text-right">
                    <p>{item.target} {item.unit}</p>
                    <p className="text-sm text-gray-400">Target</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <Link
              href={`/production/wip/${currentSpk.id}`}
              className="flex items-center px-6 py-2 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc]"
            >
              <FiPlay className="mr-2" />
              Lanjutkan Produksi
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-gray-700 p-6 rounded-lg shadow text-center">
          <p className="mb-4">Anda tidak memiliki SPK aktif saat ini</p>
          <Link
            href="/production/spk-list"
            className="inline-flex items-center px-4 py-2 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc]"
          >
            Lihat Daftar SPK Tersedia
          </Link>
        </div>
      )}
    </div>
  );
}