// components/dashboard/inventory/StockAdjustmentForm.tsx
'use client';

import { InventoryItem } from '@/types/slicing/inventory/inventory';
import { useState } from 'react';

export default function StockAdjustmentForm({ 
  item, 
  onCancel 
}: { 
  item: InventoryItem | null; 
  onCancel: () => void; 
}) {
  const [stock, setStock] = useState(item?.currentStock.toString() || '');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;
    
    setIsSubmitting(true);
    console.log('Adjusting stock for:', item.id, 'to:', stock, 'reason:', reason);
    // Di sini akan panggil API untuk adjustment
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Stok berhasil disesuaikan!');
      onCancel();
    }, 1000);
  };

  if (!item) {
    return (
      <div className="bg-gray-700 p-6 rounded-lg shadow">
        <p className="text-gray-400">Pilih item dari tabel inventory untuk menyesuaikan stok</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-700 p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Sesuaikan Stok: {item.name}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Stok Saat Ini
          </label>
          <p className="text-lg font-semibold">{item.currentStock} {item.unit}</p>
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Stok Baru
          </label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="w-full p-2 bg-gray-800 border border-gray-600 rounded text-white"
            required
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Alasan Penyesuaian
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full p-2 bg-gray-800 border border-gray-600 rounded text-white"
            rows={3}
            required
          />
        </div>
        
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-600 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-600"
            disabled={isSubmitting}
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Memproses...' : 'Sesuaikan Stok'}
          </button>
        </div>
      </form>
    </div>
  );
}