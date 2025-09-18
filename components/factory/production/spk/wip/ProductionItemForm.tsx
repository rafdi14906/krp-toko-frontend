// app/slicing/factory/production/wip/components/ProductionItemForm.tsx
import React from 'react';
import { ProductionItem, ProductionItemData } from '@/types/factory/production/wip';

const ProductionItemForm: React.FC<{
  item: ProductionItem;
  data: ProductionItemData;
  onChange: (updatedData: ProductionItemData) => void;
}> = ({ item, data, onChange }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg mb-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-medium text-lg">{item.name}</h3>
          <p className="text-gray-400 text-sm">{item.type} • Target: {item.target} {item.unit}</p>
        </div>
        <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">
          {item.unit}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Output Aktual
          </label>
          <input
            type="number"
            className="w-full px-4 py-2 bg-gray-600 border border-gray-500 rounded-md"
            min="0"
            value={data.actualOutput}
            onChange={(e) => onChange({
              ...data,
              actualOutput: parseInt(e.target.value) || 0
            })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Output Baik
          </label>
          <input
            type="number"
            className="w-full px-4 py-2 bg-gray-600 border border-gray-500 rounded-md"
            min="0"
            max={data.actualOutput}
            value={data.goodOutput}
            onChange={(e) => onChange({
              ...data,
              goodOutput: parseInt(e.target.value) || 0
            })}
            required
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-300 mb-1">
          Catatan Produksi
        </label>
        <textarea
          className="w-full px-4 py-2 bg-gray-600 border border-gray-500 rounded-md"
          rows={2}
          value={data.notes}
          onChange={(e) => onChange({
            ...data,
            notes: e.target.value
          })}
          placeholder={`Catatan untuk ${item.name}`}
        />
      </div>
    </div>
  );
};

export default ProductionItemForm;