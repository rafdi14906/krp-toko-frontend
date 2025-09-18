// app/slicing/factory/production/wip/components/MaterialUsageForm.tsx
import React from 'react';
import { MaterialUsage, ProductionItem } from '@/types/factory/production/wip';

const MaterialUsageForm: React.FC<{
  item: ProductionItem;
  materials: MaterialUsage[];
  onChange: (materials: MaterialUsage[]) => void;
}> = ({ item, materials, onChange }) => {
  const handleMaterialChange = (index: number, field: string, value: any) => {
    const updatedMaterials = [...materials];
    updatedMaterials[index] = { ...updatedMaterials[index], [field]: value };
    onChange(updatedMaterials);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg mb-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-medium text-lg">{item.name}</h3>
          <p className="text-gray-400 text-sm">Bahan Baku: {item.rawMaterial}</p>
        </div>
      </div>

      {materials.map((material, index) => (
        <div key={index} className="mb-4 p-3 bg-gray-700 rounded-md">
          <div className="flex justify-between mb-2">
            <h4 className="font-medium">{material.name}</h4>
            <span className="text-gray-400 text-sm">
              Stok: {material.stock} {material.unit}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Pakai
              </label>
              <input
                type="number"
                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded-md"
                min="0"
                max={material.stock}
                value={material.used}
                onChange={(e) => handleMaterialChange(index, 'used', parseInt(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Sisa
              </label>
              <input
                type="number"
                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded-md"
                min="0"
                value={material.remaining}
                onChange={(e) => handleMaterialChange(index, 'remaining', parseInt(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Unit
              </label>
              <select
                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded-md"
                value={material.unit}
                onChange={(e) => handleMaterialChange(index, 'unit', e.target.value)}
              >
                <option value="KG">KG</option>
                <option value="ROLL">ROLL</option>
                <option value="PCS">PCS</option>
                <option value="L">L</option>
              </select>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MaterialUsageForm;