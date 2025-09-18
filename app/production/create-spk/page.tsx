'use client';

import { useState } from 'react';
import DashboardLayout from '@/layouts/DashboardLayout';
import SpkForm from './components/SpkForm';
import SpkItems from './components/SpkItems';

export default function CreateSpkPage() {
  const [spkData, setSpkData] = useState({
    spkNumber: '',
    date: new Date().toISOString().split('T')[0],
    supervisor: 'John Doe', // Default dari session login
    operator: '',
    priority: 'normal' as 'low' | 'normal' | 'high',
    notes: '',
  });

  const [items, setItems] = useState<
    Array<{
      id: string;
      productId: string;
      productName: string;
      type: 'finish' | 'semi-finish';
      quantity: number;
      uom: 'ROLL' | 'METER' | 'PCS';
    }>
  >([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validasi
    if (!spkData.operator || items.length === 0) {
      alert('Harap isi semua field dan tambahkan minimal 1 item produksi!');
      return;
    }

    // Kirim data ke API
    try {
      const response = await fetch('/api/production/spk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...spkData, items }),
      });
      
      if (response.ok) {
        alert('SPK berhasil dibuat!');
        // Reset form
        setSpkData({
          ...spkData,
          operator: '',
          notes: '',
        });
        setItems([]);
      } else {
        throw new Error('Gagal membuat SPK');
      }
    } catch (error) {
      let errorMessage = "Terjadi error";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      alert('Terjadi error: ' + errorMessage);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold">Buat SPK Produksi</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form SPK */}
          <div className="lg:col-span-1">
            <SpkForm 
              spkData={spkData} 
              setSpkData={setSpkData} 
            />
          </div>

          {/* Daftar Item Produksi */}
          <div className="lg:col-span-2">
            <SpkItems 
              items={items} 
              setItems={setItems} 
            />

            {/* Submit Button */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc] transition-colors"
              >
                Buat SPK
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}   