'use client';
import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import SpkList from '@/components/spk-v3/SpkList';
import CreateSpkModal from '@/components/spk-v3/CreateSpkModal';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function SPKPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Dummy user role - untuk sementara kita set sebagai 'supervisor'
  const currentUserRole = 'supervisor'; // atau 'operator'
  // const currentUserRole = 'operator'; // atau 'supervisor'

  return (
    <DashboardLayout>
      <div className="bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-100">Manajemen SPK</h1>
          {currentUserRole === 'supervisor' && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-[#00a0e9] hover:bg-[#0088cc] text-white py-2 px-4 rounded-md flex items-center"
            >
              <FiPlus className="mr-2" /> Buat SPK Baru
            </button>
          )}
        </div>

        <SpkList />

        {showCreateModal && (
          <CreateSpkModal onClose={() => setShowCreateModal(false)} />
        )}
      </div>
    </DashboardLayout>
  );
}