// components/dashboard/inventory/StockInOutForm.tsx
'use client';

import { InventoryItem } from '@/types/slicing/inventory/inventory';
import { useState } from 'react';

export default function StockInOutForm({ 
  item, 
  onCancel 
}: { 
  item: InventoryItem | null; 
  onCancel: () => void; 
}) {
  const [quantity, setQuantity] = useState('');
  const [transactionType, setTransactionType] = useState<'STOCK_IN' | 'STOCK_OUT'>('STOCK_IN');
  const [reference, setReference] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;
    
    setIsSubmitting(true);
    console.log('Stock in/out:', transactionType, 'for:', item.id, 'quantity:', quantity, 'reference:', reference);
    // Di sini akan panggil API untuk stock in/out
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Transaksi berhasil dicatat!');
      onCancel();
    }, 1000);
  };

  if (!item) {
    return (
      <div className="bg-gray-700 p-6 rounded-lg shadow">
        <p className="text-gray-400">Pilih item dari tabel inventory untuk mencatat transaksi manual</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-700 p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Transaksi Manual: {item.name}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Jenis Transaksi
          </label>
          <div className="flex space-x-4">
            <label className="inline-flex items-center">
              <input
                type="radio"
                className="form-radio text-blue-500"
                name="transactionType"
                value="STOCK_IN"
                checked={transactionType === 'STOCK_IN'}
                onChange={() => setTransactionType('STOCK_IN')}
              />
              <span className="ml-2 text-gray-300">Stock In</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                className="form-radio text-blue-500"
                name="transactionType"
                value="STOCK_OUT"
                checked={transactionType === 'STOCK_OUT'}
                onChange={() => setTransactionType('STOCK_OUT')}
              />
              <span className="ml-2 text-gray-300">Stock Out</span>
            </label>
          </div>
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Kuantitas
          </label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full p-2 bg-gray-800 border border-gray-600 rounded text-white"
            required
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Nomor Referensi
          </label>
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            className="w-full p-2 bg-gray-800 border border-gray-600 rounded text-white"
            required
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Catatan
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-2 bg-gray-800 border border-gray-600 rounded text-white"
            rows={3}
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
            {isSubmitting ? 'Memproses...' : 'Catat Transaksi'}
          </button>
        </div>
      </form>
    </div>
  );
}