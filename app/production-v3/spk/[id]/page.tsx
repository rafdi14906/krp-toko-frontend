'use client';
import { useParams } from 'next/navigation';
import { dummySpkList } from '@/lib/dummyData-v3';
import SpkStatusBadge from '@/components/spk-v3/SpkStatusBadge';
import SpkProgressForm from '@/components/spk-v3/SpkProgressForm';
import { FiClock, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function SPKDetailPage() {
  const { id } = useParams();
  const spk = dummySpkList.find(spk => spk.id === id);

  if (!spk) {
    return (
      <DashboardLayout>
        <div className="bg-gray-800 rounded-lg shadow-md p-6 text-center">
          <h2 className="text-xl font-bold text-gray-100">SPK Tidak Ditemukan</h2>
          <Link href="/dashboard/spk" className="text-[#00a0e9] hover:underline mt-4 inline-block">
            Kembali ke daftar SPK
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <Link href="/production-v3/spk" className="text-[#00a0e9] hover:text-[#0088cc] flex items-center mb-4">
            <FiArrowLeft className="mr-2" /> Kembali ke Daftar SPK
          </Link>

          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-100">{spk.spkNumber}</h1>
              <p className="text-gray-400 mt-1">{spk.product}</p>
            </div>
            <SpkStatusBadge status={spk.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-900 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-300 mb-3">Detail Produksi</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Jumlah</span>
                  <span className="text-gray-100">{spk.quantity} unit</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Operator</span>
                  <span className="text-gray-100">{spk.assignedOperator}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Tanggal Dibuat</span>
                  <span className="text-gray-100">{spk.createdAt.toLocaleDateString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 flex items-center">
                    <FiClock className="mr-1" /> Batas Waktu
                  </span>
                  <span className="text-gray-100">{spk.deadline.toLocaleDateString('id-ID')}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-300 mb-3">Bahan Baku</h3>
              <div className="space-y-3">
                {spk.materials.map((material, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-gray-500">{material.name}</span>
                    <span className="text-gray-100">{material.required} kg</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <SpkProgressForm spk={spk} />
        </div>
      </div>
    </DashboardLayout>
  );
}