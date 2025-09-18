'use client';

import { useState } from 'react';
import { FiPlus, FiTrash2, FiSave } from 'react-icons/fi';

interface MaterialUsageProps {
  spkId: string;
}

export default function MaterialUsage({ spkId }: MaterialUsageProps) {
  const [materials, setMaterials] = useState([
    { id: 1, name: 'Karet Mentah', batch: 'KR-2023-11-001', used: 50, unit: 'KG', notes: '' }
  ]);

  const [newMaterial, setNewMaterial] = useState({
    name: '',
    batch: '',
    used: 0,
    unit: 'KG',
    notes: ''
  });

  const addMaterial = () => {
    if (!newMaterial.name || !newMaterial.batch) return;
    
    setMaterials([...materials, {
      ...newMaterial,
      id: Date.now()
    }]);
    
    setNewMaterial({
      name: '',
      batch: '',
      used: 0,
      unit: 'KG',
      notes: ''
    });
  };

  const removeMaterial = (id: number) => {
    setMaterials(materials.filter(m => m.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Data bahan baku:', { spkId, materials });
    alert('Data bahan baku berhasil disimpan!');
  };

  return (
    <div className="bg-gray-700 p-6 rounded-lg shadow mt-6">
      <h2 className="text-xl font-medium mb-6">Pemakaian Bahan Baku</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-600">
            <thead className="bg-gray-600">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Bahan Baku</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">No. Batch</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Jumlah</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Satuan</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Catatan</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="bg-gray-700 divide-y divide-gray-600">
              {materials.map((material) => (
                <tr key={material.id}>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <input
                      type="text"
                      className="w-full bg-gray-600 border-0 focus:ring-[#00a0e9]"
                      value={material.name}
                      onChange={(e) => setMaterials(materials.map(m => 
                        m.id === material.id ? {...m, name: e.target.value} : m
                      ))}
                      required
                    />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <input
                      type="text"
                      className="w-full bg-gray-600 border-0 focus:ring-[#00a0e9]"
                      value={material.batch}
                      onChange={(e) => setMaterials(materials.map(m => 
                        m.id === material.id ? {...m, batch: e.target.value} : m
                      ))}
                      required
                    />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <input
                      type="number"
                      className="w-20 bg-gray-600 border-0 focus:ring-[#00a0e9]"
                      value={material.used}
                      onChange={(e) => setMaterials(materials.map(m => 
                        m.id === material.id ? {...m, used: Number(e.target.value)} : m
                      ))}
                      min="0"
                      step="0.1"
                      required
                    />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <select
                      className="bg-gray-600 border-0 focus:ring-[#00a0e9]"
                      value={material.unit}
                      onChange={(e) => setMaterials(materials.map(m => 
                        m.id === material.id ? {...m, unit: e.target.value} : m
                      ))}
                    >
                      <option value="KG">KG</option>
                      <option value="METER">METER</option>
                      <option value="LITER">LITER</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="text"
                      className="w-full bg-gray-600 border-0 focus:ring-[#00a0e9]"
                      value={material.notes}
                      onChange={(e) => setMaterials(materials.map(m => 
                        m.id === material.id ? {...m, notes: e.target.value} : m
                      ))}
                    />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={() => removeMaterial(material.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
              <tr>
                <td className="px-4 py-3 whitespace-nowrap">
                  <input
                    type="text"
                    className="w-full bg-gray-600 border-0 focus:ring-[#00a0e9]"
                    placeholder="Nama bahan"
                    value={newMaterial.name}
                    onChange={(e) => setNewMaterial({...newMaterial, name: e.target.value})}
                  />
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <input
                    type="text"
                    className="w-full bg-gray-600 border-0 focus:ring-[#00a0e9]"
                    placeholder="No. batch"
                    value={newMaterial.batch}
                    onChange={(e) => setNewMaterial({...newMaterial, batch: e.target.value})}
                  />
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <input
                    type="number"
                    className="w-20 bg-gray-600 border-0 focus:ring-[#00a0e9]"
                    value={newMaterial.used}
                    onChange={(e) => setNewMaterial({...newMaterial, used: Number(e.target.value)})}
                    min="0"
                    step="0.1"
                  />
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <select
                    className="bg-gray-600 border-0 focus:ring-[#00a0e9]"
                    value={newMaterial.unit}
                    onChange={(e) => setNewMaterial({...newMaterial, unit: e.target.value})}
                  >
                    <option value="KG">KG</option>
                    <option value="METER">METER</option>
                    <option value="LITER">LITER</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <input
                    type="text"
                    className="w-full bg-gray-600 border-0 focus:ring-[#00a0e9]"
                    placeholder="Catatan"
                    value={newMaterial.notes}
                    onChange={(e) => setNewMaterial({...newMaterial, notes: e.target.value})}
                  />
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right">
                  <button
                    type="button"
                    onClick={addMaterial}
                    className="text-[#00a0e9] hover:text-[#0088cc]"
                  >
                    <FiPlus />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center px-6 py-2 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc] transition-colors"
          >
            <FiSave className="mr-2" />
            Simpan Bahan Baku
          </button>
        </div>
      </form>
    </div>
  );
}