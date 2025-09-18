'use client';

import { useState } from 'react';
import { FiSave } from 'react-icons/fi';

interface ProductionFormProps {
  spkId: string;
}

export default function ProductionForm({ spkId }: ProductionFormProps) {
  const [productionData, setProductionData] = useState({
    actualOutput: 0,
    goodOutput: 0,
    notes: '',
    startTime: '',
    endTime: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Kirim data ke API
    console.log('Data produksi:', { spkId, ...productionData });
    alert('Data produksi berhasil disimpan!');
  };

  return (
    <div className="bg-gray-700 p-6 rounded-lg shadow mt-6">
      <h2 className="text-xl font-medium mb-6">Pencatatan Hasil Produksi</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Output Aktual (ROLL)
            </label>
            <input
              type="number"
              className="w-full px-4 py-2 bg-gray-600 border border-gray-500 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={productionData.actualOutput}
              onChange={(e) => setProductionData({...productionData, actualOutput: Number(e.target.value)})}
              min="0"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Output Baik (ROLL)
            </label>
            <input
              type="number"
              className="w-full px-4 py-2 bg-gray-600 border border-gray-500 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={productionData.goodOutput}
              onChange={(e) => setProductionData({...productionData, goodOutput: Number(e.target.value)})}
              min="0"
              max={productionData.actualOutput}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Waktu Mulai
            </label>
            <input
              type="datetime-local"
              className="w-full px-4 py-2 bg-gray-600 border border-gray-500 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={productionData.startTime}
              onChange={(e) => setProductionData({...productionData, startTime: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Waktu Selesai
            </label>
            <input
              type="datetime-local"
              className="w-full px-4 py-2 bg-gray-600 border border-gray-500 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={productionData.endTime}
              onChange={(e) => setProductionData({...productionData, endTime: e.target.value})}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Catatan Produksi
          </label>
          <textarea
            className="w-full px-4 py-2 bg-gray-600 border border-gray-500 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
            rows={3}
            value={productionData.notes}
            onChange={(e) => setProductionData({...productionData, notes: e.target.value})}
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center px-6 py-2 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc] transition-colors"
          >
            <FiSave className="mr-2" />
            Simpan Produksi
          </button>
        </div>
      </form>
    </div>
  );
}