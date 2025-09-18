'use client';
import { useState } from 'react';
import { FiX } from 'react-icons/fi';
import { dummyOperators } from '@/lib/dummyData-v3';

interface CreateSpkModalProps {
  onClose: () => void;
}

export default function CreateSpkModal({ onClose }: CreateSpkModalProps) {
  const [formData, setFormData] = useState({
    product: '',
    quantity: '',
    operator: '',
    deadline: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logika submit SPK baru
    console.log('SPK baru dibuat:', formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg w-full max-w-md max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold text-gray-100">Buat SPK Baru</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <FiX size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4">
          <div className="mb-4">
            <label className="block text-gray-400 mb-2">Produk</label>
            <input
              type="text"
              value={formData.product}
              onChange={(e) => setFormData({...formData, product: e.target.value})}
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-gray-100"
              placeholder="Nama produk"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-400 mb-2">Jumlah Produksi</label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: e.target.value})}
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-gray-100"
              placeholder="Jumlah unit"
              required
              min="1"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-400 mb-2">Operator</label>
            <select
              value={formData.operator}
              onChange={(e) => setFormData({...formData, operator: e.target.value})}
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-gray-100"
              required
            >
              <option value="">Pilih Operator</option>
              {dummyOperators.map(operator => (
                <option key={operator.id} value={operator.id}>
                  {operator.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-400 mb-2">Batas Waktu</label>
            <input
              type="date"
              value={formData.deadline}
              onChange={(e) => setFormData({...formData, deadline: e.target.value})}
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-gray-100"
              required
            />
          </div>
          
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-600 rounded-md text-gray-300 hover:bg-gray-700"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#00a0e9] rounded-md text-white hover:bg-[#0088cc]"
            >
              Buat SPK
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}