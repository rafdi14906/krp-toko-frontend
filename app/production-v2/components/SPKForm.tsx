'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiSave, FiX } from 'react-icons/fi';

export default function SPKForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    productName: '',
    quantity: '',
    unit: 'pcs',
    priority: 'normal',
    dueDate: '',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // API call to create SPK
    router.push('/dashboard/production/spk');
  };

  return (
    <div className="max-w-2xl mx-auto bg-gray-800 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-6">Buat SPK Baru</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nama Produk</label>
            <input
              type="text"
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2"
              value={formData.productName}
              onChange={(e) => setFormData({...formData, productName: e.target.value})}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Quantity</label>
            <div className="flex">
              <input
                type="number"
                className="w-3/4 bg-gray-700 border border-gray-600 rounded-l-md p-2"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                required
              />
              <select
                className="w-1/4 bg-gray-700 border border-gray-600 rounded-r-md p-2"
                value={formData.unit}
                onChange={(e) => setFormData({...formData, unit: e.target.value})}
              >
                <option value="pcs">pcs</option>
                <option value="kg">kg</option>
                <option value="meter">meter</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Priority</label>
            <select
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2"
              value={formData.priority}
              onChange={(e) => setFormData({...formData, priority: e.target.value})}
            >
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Due Date</label>
            <input
              type="date"
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2"
              value={formData.dueDate}
              onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
              required
            />
          </div>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Catatan</label>
          <textarea
            className="w-full bg-gray-700 border border-gray-600 rounded-md p-2"
            rows={3}
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
          />
        </div>
        
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => router.push('/dashboard/production/spk')}
            className="flex items-center px-4 py-2 bg-gray-600 rounded-md hover:bg-gray-500"
          >
            <FiX className="mr-2" /> Cancel
          </button>
          <button
            type="submit"
            className="flex items-center px-4 py-2 bg-[#00a0e9] rounded-md hover:bg-[#0088cc]"
          >
            <FiSave className="mr-2" /> Simpan SPK
          </button>
        </div>
      </form>
    </div>
  );
}