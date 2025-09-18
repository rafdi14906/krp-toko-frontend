'use client';

import { useState } from 'react';
import { FiPlus, FiTrash2, FiSave } from 'react-icons/fi';

interface DefectReportProps {
  spkId: string;
}

export default function DefectReport({ spkId }: DefectReportProps) {
  const [defects, setDefects] = useState([
    { id: 1, type: 'Dimensi Tidak Sesuai', quantity: 5, notes: 'Terlalu pendek 2cm' }
  ]);

  const [newDefect, setNewDefect] = useState({
    type: '',
    quantity: 0,
    notes: ''
  });

  const addDefect = () => {
    if (!newDefect.type) return;
    
    setDefects([...defects, {
      ...newDefect,
      id: Date.now()
    }]);
    
    setNewDefect({
      type: '',
      quantity: 0,
      notes: ''
    });
  };

  const removeDefect = (id: number) => {
    setDefects(defects.filter(d => d.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Data cacat produksi:', { spkId, defects });
    alert('Data cacat produksi berhasil disimpan!');
  };

  return (
    <div className="bg-gray-700 p-6 rounded-lg shadow mt-6">
      <h2 className="text-xl font-medium mb-6">Laporan Cacat Produksi</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-600">
            <thead className="bg-gray-600">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Jenis Cacat</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Jumlah</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Keterangan</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="bg-gray-700 divide-y divide-gray-600">
              {defects.map((defect) => (
                <tr key={defect.id}>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <input
                      type="text"
                      className="w-full bg-gray-600 border-0 focus:ring-[#00a0e9]"
                      value={defect.type}
                      onChange={(e) => setDefects(defects.map(d => 
                        d.id === defect.id ? {...d, type: e.target.value} : d
                      ))}
                      required
                    />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <input
                      type="number"
                      className="w-20 bg-gray-600 border-0 focus:ring-[#00a0e9]"
                      value={defect.quantity}
                      onChange={(e) => setDefects(defects.map(d => 
                        d.id === defect.id ? {...d, quantity: Number(e.target.value)} : d
                      ))}
                      min="0"
                      required
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="text"
                      className="w-full bg-gray-600 border-0 focus:ring-[#00a0e9]"
                      value={defect.notes}
                      onChange={(e) => setDefects(defects.map(d => 
                        d.id === defect.id ? {...d, notes: e.target.value} : d
                      ))}
                    />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={() => removeDefect(defect.id)}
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
                    placeholder="Jenis cacat"
                    value={newDefect.type}
                    onChange={(e) => setNewDefect({...newDefect, type: e.target.value})}
                  />
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <input
                    type="number"
                    className="w-20 bg-gray-600 border-0 focus:ring-[#00a0e9]"
                    value={newDefect.quantity}
                    onChange={(e) => setNewDefect({...newDefect, quantity: Number(e.target.value)})}
                    min="0"
                  />
                </td>
                <td className="px-4 py-3">
                  <input
                    type="text"
                    className="w-full bg-gray-600 border-0 focus:ring-[#00a0e9]"
                    placeholder="Keterangan"
                    value={newDefect.notes}
                    onChange={(e) => setNewDefect({...newDefect, notes: e.target.value})}
                  />
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right">
                  <button
                    type="button"
                    onClick={addDefect}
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
            Simpan Laporan Cacat
          </button>
        </div>
      </form>
    </div>
  );
}