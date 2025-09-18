'use client';

import { useState } from 'react';
import { FiChevronDown, FiPlus, FiTrash2 } from 'react-icons/fi';

interface SpkItemsProps {
  items: Array<{
    id: string;
    productId: string;
    productName: string;
    type: 'finish' | 'semi-finish';
    quantity: number;
    uom: 'ROLL' | 'METER' | 'PCS';
  }>;
  setItems: React.Dispatch<React.SetStateAction<any>>;
}

export default function SpkItems({ items, setItems }: SpkItemsProps) {
  const [newItem, setNewItem] = useState({
    productId: '',
    productName: '',
    type: 'finish' as 'finish' | 'semi-finish',
    quantity: 1,
    uom: 'ROLL' as 'ROLL' | 'METER' | 'PCS',
  });

  const addItem = () => {
    if (!newItem.productId || !newItem.productName) {
      alert('Harap isi nama produk dan ID!');
      return;
    }

    setItems([
      ...items,
      {
        ...newItem,
        id: Date.now().toString(),
      },
    ]);

    // Reset form
    setNewItem({
      productId: '',
      productName: '',
      type: 'finish',
      quantity: 1,
      uom: 'ROLL',
    });
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="bg-gray-700 p-6 rounded-lg shadow">
      <h2 className="text-lg font-medium mb-4">Item Produksi</h2>

      {/* Form Tambah Item */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Nama Produk <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
            value={newItem.productName}
            onChange={(e) => setNewItem({ ...newItem, productName: e.target.value })}
            placeholder="Nama produk"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-1">
            ID Produk
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
            value={newItem.productId}
            onChange={(e) => setNewItem({ ...newItem, productId: e.target.value })}
            placeholder="ID"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Jenis
          </label>
          <div className="relative w-full">
            <select 
              className="w-full px-2 pr-10 py-2 bg-gray-600 border border-gray-500 rounded-md appearance-none focus:ring-2 focus:ring-[#00a0e9] focus:border-[#00a0e9] text-gray-100"
            >
              <option className="px-2">Finish Good</option>
              <option className="px-2">Semi-Finish Good</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
              <FiChevronDown className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Jumlah
          </label>
          <input
            type="number"
            min="1"
            className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
            value={newItem.quantity}
            onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 1 })}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Satuan
          </label>
          <div className="relative w-full">
            <select
              className="w-full px-2 pr-10 py-2 bg-gray-600 border border-gray-500 rounded-md appearance-none focus:ring-2 focus:ring-[#00a0e9] focus:border-[#00a0e9] text-gray-100"
              value={newItem.uom}
              onChange={(e) => setNewItem({ ...newItem, uom: e.target.value as any })}
            >
              <option value="ROLL">ROLL</option>
              <option value="METER">METER</option>
              <option value="PCS">PCS</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
              <FiChevronDown className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Tombol Tambah */}
      <button
        onClick={addItem}
        className="flex items-center px-4 py-2 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc] transition-colors mb-6"
      >
        <FiPlus className="mr-2" />
        Tambah Item
      </button>

      {/* Daftar Item */}
      {items.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-600">
            <thead className="bg-gray-600">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Produk
                </th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Jenis
                </th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Jumlah
                </th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-700 divide-y divide-gray-600">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-2 whitespace-nowrap">
                    <div className="text-sm font-medium text-white">
                      {item.productName}
                    </div>
                    <div className="text-xs text-gray-400">
                      ID: {item.productId}
                    </div>
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        item.type === 'finish'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      {item.type === 'finish' ? 'Finish Good' : 'Semi-Finish'}
                    </span>
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    <div className="text-sm text-white">
                      {item.quantity} {item.uom}
                    </div>
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-6 text-gray-400">
          Belum ada item produksi
        </div>
      )}
    </div>
  );
}