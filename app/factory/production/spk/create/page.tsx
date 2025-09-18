'use client';

import { useState } from 'react';
import DashboardLayout from '@/layouts/DashboardLayout';
import SpkForm from '@/components/factory/production/spk/create/SpkForm';
import SpkItems from '@/components/factory/production/spk/create/SpkItems';
import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';

// Definisikan tipe data untuk bahan baku dan item produksi
interface RawMaterial {
  id: string;
  materialId: string;
  materialName: string;
  quantity: number;
  uom: 'KG' | 'METER' | 'PCS';
}

interface ProductionItem {
  id: string;
  productId: string;
  productName: string;
  type: 'finish' | 'semi-finish';
  quantity: number;
  uom: 'ROLL' | 'METER' | 'PCS';
  rawMaterials: RawMaterial[];
}

export default function CreateSpkPage() {
  const [spkData, setSpkData] = useState({
    spkNumber: '',
    date: new Date().toISOString().split('T')[0],
    supervisor: 'John Doe', // Default dari session login
    operator: '',
    priority: 'normal' as 'low' | 'normal' | 'high',
    notes: '',
  });

  // Gunakan tipe ProductionItem untuk state items
  const [items, setItems] = useState<ProductionItem[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi
    if (!spkData.operator || items.length === 0) {
      alert('Harap isi semua field dan tambahkan minimal 1 item produksi!');
      return;
    }

    // Validasi tambahan: pastikan setiap item memiliki bahan baku
    const hasEmptyRawMaterials = items.some(item => item.rawMaterials.length === 0);
    if (hasEmptyRawMaterials) {
      alert('Setiap item produksi harus memiliki minimal 1 bahan baku!');
      return;
    }

    // Siapkan data untuk dikirim ke API
    const spkPayload = {
      ...spkData,
      items: items.map(item => ({
        ...item,
        // Pastikan untuk tidak mengirim id sementara dari frontend
        id: undefined, 
        rawMaterials: item.rawMaterials.map(rm => ({
          ...rm,
          id: undefined // Hapus id sementara
        }))
      }))
    };

    // Kirim data ke API
    try {
      const response = await fetch('/api/production/spk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(spkPayload),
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
        const errorData = await response.json();
        throw new Error(errorData.message || 'Gagal membuat SPK');
      }
    } catch (error) {
      let errorMessage = "Terjadi kesalahan";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      alert('Terjadi error: ' + errorMessage);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <Link 
          href="/factory/production/spk" 
          className="text-[#00a0e9] hover:text-[#0088cc] flex items-center mb-4"
        >
          <FiArrowLeft className="mr-2" /> Kembali ke Daftar SPK
        </Link>
        
        <h1 className="text-2xl font-bold">Buat SPK Produksi</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form SPK */}
          <div className="lg:col-span-1">
            <SpkForm 
              spkData={spkData} 
              setSpkData={setSpkData} 
            />
          </div>

          {/* Daftar Item Produksi dengan bahan baku */}
          <div className="lg:col-span-2">
            <SpkItems 
              items={items} 
              setItems={setItems} 
            />

            {/* Submit Button */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc] transition-colors font-medium"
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