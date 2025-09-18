// components/dashboard/inventory/InventoryTable.tsx
'use client';

import { InventoryItem } from "@/types/slicing/inventory/inventory";


export default function InventoryTable({ 
  items, 
  onSelectItem 
}: { 
  items: InventoryItem[]; 
  onSelectItem: (item: InventoryItem) => void; 
}) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'RAW_MATERIAL':
        return 'bg-yellow-800 text-yellow-200';
      case 'SEMI_FINISHED':
        return 'bg-blue-800 text-blue-200';
      case 'FINISHED_GOOD':
        return 'bg-green-800 text-green-200';
      case 'DEFECT':
        return 'bg-red-800 text-red-200';
      default:
        return 'bg-gray-800 text-gray-200';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-gray-700 rounded-lg">
        <thead>
          <tr className="bg-gray-800 text-gray-300">
            <th className="py-3 px-4 text-left">Item</th>
            <th className="py-3 px-4 text-left">Kategori</th>
            <th className="py-3 px-4 text-right">Stok Saat Ini</th>
            <th className="py-3 px-4 text-right">Stok Minimum</th>
            <th className="py-3 px-4 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-t border-gray-600 hover:bg-gray-750">
              <td className="py-3 px-4">
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-gray-400">{item.sku}</div>
              </td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded text-xs ${getCategoryColor(item.category)}`}>
                  {item.category.replace('_', ' ')}
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                {item.currentStock} {item.unit}
              </td>
              <td className="py-3 px-4 text-right">
                {item.minStock} {item.unit}
              </td>
              <td className="py-3 px-4 text-right">
                <button
                  onClick={() => onSelectItem(item)}
                  className="text-blue-400 hover:text-blue-300 px-2 py-1 rounded hover:bg-blue-900/30"
                >
                  Sesuaikan
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}