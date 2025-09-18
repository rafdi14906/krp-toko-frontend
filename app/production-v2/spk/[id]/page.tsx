'use client';

import { notFound } from 'next/navigation';
import SPKProgressForm from '../../components/SPKProgressForm';
import SPKStatusBadge from '../../components/SPKStatusBadge';
import { getDummySPKDetail } from '@/data/spk';

export default async function SPKDetailPage({ params }: { params: { id: string } }) {
  const spk = await getDummySPKDetail(params.id); // Will be replaced with real API call
  
  if (!spk) return notFound();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">{spk.productName}</h1>
          <p className="text-gray-400">SPK-{spk.id}</p>
        </div>
        <SPKStatusBadge status={spk.status} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-gray-800 p-6 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Detail SPK</h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-gray-400">Quantity</p>
              <p>{spk.quantity} {spk.unit}</p>
            </div>
            <div>
              <p className="text-gray-400">Priority</p>
              <p className="capitalize">{spk.priority}</p>
            </div>
            <div>
              <p className="text-gray-400">Created At</p>
              <p>{new Date(spk.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-400">Due Date</p>
              <p>{new Date(spk.dueDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-gray-400">Assigned To</p>
              <p>{spk.assignedTo || '-'}</p>
            </div>
            <div>
              <p className="text-gray-400">Status</p>
              <p className="capitalize">{spk.status.toLowerCase().replace('_', ' ')}</p>
            </div>
          </div>

          {spk.notes && (
            <div>
              <p className="text-gray-400">Catatan</p>
              <p className="whitespace-pre-line">{spk.notes}</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {spk.status === 'IN_PROGRESS' && (
            <SPKProgressForm spkId={spk.id} />
          )}

          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-lg font-semibold mb-4">Riwayat</h2>
            <div className="space-y-4">
              {spk.history.map((item, index) => (
                <div key={index} className="border-l-2 border-[#00a0e9] pl-4 py-1">
                  <p className="font-medium">{item.action}</p>
                  <p className="text-sm text-gray-400">
                    {new Date(item.timestamp).toLocaleString()} • {item.user}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}