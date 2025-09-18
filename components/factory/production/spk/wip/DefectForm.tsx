// app/slicing/factory/production/wip/components/DefectForm.tsx
import React from 'react';
import { Defect, ProductionItem } from '@/types/factory/production/wip';

const DefectForm: React.FC<{
  item: ProductionItem;
  defects?: Defect[];
  onChange: (defects: Defect[]) => void;
}> = ({ item, defects = [], onChange }) => {
  const handleDefectChange = (index: number, field: string, value: any) => {
    const updatedDefects = [...defects];
    updatedDefects[index] = { ...updatedDefects[index], [field]: value };
    onChange(updatedDefects);
  };

  const addNewDefect = () => {
    const newDefect: Defect = {
      id: Date.now(),
      type: '',
      quantity: 0,
      notes: ''
    };
    onChange([...defects, newDefect]);
  };

  const removeDefect = (index: number) => {
    const updatedDefects = [...defects];
    updatedDefects.splice(index, 1);
    onChange(updatedDefects);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg mb-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-medium text-lg">{item.name}</h3>
          <p className="text-gray-400 text-sm">Total Output: {item.target} {item.unit}</p>
        </div>
      </div>

      <div className="mb-4">
        <button
          type="button"
          className="px-3 py-1 bg-gray-700 text-sm rounded-md hover:bg-gray-600"
          onClick={addNewDefect}
        >
          + Tambah Cacat
        </button>
      </div>

      {defects.map((defect, index) => (
        <div key={defect.id} className="mb-3 p-3 bg-gray-700 rounded-md">
          <div className="flex justify-between mb-2">
            <h4 className="font-medium">Cacat #{index + 1}</h4>
            <button
              type="button"
              className="text-red-500 text-sm"
              onClick={() => removeDefect(index)}
            >
              Hapus
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Jenis Cacat
              </label>
              <select
                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded-md"
                value={defect.type}
                onChange={(e) => handleDefectChange(index, 'type', e.target.value)}
                required
              >
                <option value="">Pilih Jenis</option>
                <option value="PELEBURAN">Peleburan</option>
                <option value="CACAT_CETAK">Cacat Cetak</option>
                <option value="DIMENSI">Dimensi Tidak Sesuai</option>
                <option value="WARNA">Warna Tidak Konsisten</option>
                <option value="LABEL">Kesalahan Label</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Jumlah
              </label>
              <input
                type="number"
                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded-md"
                min="0"
                max={item.target}
                value={defect.quantity}
                onChange={(e) => handleDefectChange(index, 'quantity', parseInt(e.target.value) || 0)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Unit
              </label>
              <input
                type="text"
                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded-md"
                value={item.unit}
                readOnly
              />
            </div>
          </div>

          <div className="mt-2">
            <label className="block text-sm text-gray-300 mb-1">
              Keterangan
            </label>
            <textarea
              className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded-md"
              rows={2}
              value={defect.notes}
              onChange={(e) => handleDefectChange(index, 'notes', e.target.value)}
              placeholder="Deskripsi cacat..."
              required
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default DefectForm;