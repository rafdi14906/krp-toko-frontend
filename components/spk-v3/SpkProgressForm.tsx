'use client';
import { useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import { SPK } from '@/types/spk-v3';

interface SpkProgressFormProps {
  spk: SPK;
}

export default function SpkProgressForm({ spk }: SpkProgressFormProps) {
  const [progress, setProgress] = useState(spk.progress);
  const [goodOutput, setGoodOutput] = useState(0);
  const [materialUsage, setMaterialUsage] = useState(
    spk.materials.map(material => ({ id: material.id, used: 0 }))
  );
  const [defects, setDefects] = useState<{ name: string; quantity: number; disposition: string }[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logika submit progress
    console.log('Progress diupdate:', {
      progress,
      goodOutput,
      materialUsage,
      defects
    });
    alert('Progress produksi berhasil disimpan!');
  };

  const addDefect = () => {
    setDefects([...defects, { name: '', quantity: 0, disposition: 'REUSE' }]);
  };

  return (
    <div className="bg-gray-900 p-4 rounded-lg">
      <h3 className="font-semibold text-gray-300 mb-4">Update Progress Produksi</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-gray-400 mb-2">Progress Produksi</label>
          <div className="flex items-center space-x-4">
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-gray-100 min-w-[40px]">{progress}%</span>
          </div>
        </div>

        {progress > 0 && progress < 100 && (
          <div className="mb-6">
            <label className="block text-gray-400 mb-2">Penggunaan Bahan Baku</label>
            <div className="space-y-3">
              {spk.materials.map((material, index) => (
                <div key={material.id} className="flex justify-between items-center">
                  <span className="text-gray-300 w-1/3">{material.name}</span>
                  <div className="flex items-center w-2/3">
                    <input
                      type="number"
                      min="0"
                      max={material.required}
                      value={materialUsage[index]?.used || 0}
                      onChange={(e) => {
                        const newUsage = [...materialUsage];
                        newUsage[index].used = Number(e.target.value);
                        setMaterialUsage(newUsage);
                      }}
                      className="w-full bg-gray-800 border border-gray-700 rounded-md p-2 text-gray-100"
                    />
                    <span className="text-gray-400 ml-2">/ {material.required} kg</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {progress === 100 && (
          <div className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 mb-2">Hasil Produksi Baik</label>
                <input
                  type="number"
                  min="0"
                  max={spk.quantity}
                  value={goodOutput}
                  onChange={(e) => setGoodOutput(Number(e.target.value))}
                  className="w-full bg-gray-800 border border-gray-700 rounded-md p-2 text-gray-100"
                />
                <p className="text-gray-500 text-sm mt-1">
                  Maks: {spk.quantity} unit
                </p>
              </div>

              <div>
                <label className="block text-gray-400 mb-2">Barang Defect</label>
                <button
                  type="button"
                  onClick={addDefect}
                  className="mb-2 text-sm text-[#00a0e9] hover:text-[#0088cc]"
                >
                  + Tambah Defect
                </button>
                
                {defects.map((defect, index) => (
                  <div key={index} className="flex space-x-2 mb-2">
                    <input
                      type="text"
                      placeholder="Jenis defect"
                      value={defect.name}
                      onChange={(e) => {
                        const newDefects = [...defects];
                        newDefects[index].name = e.target.value;
                        setDefects(newDefects);
                      }}
                      className="w-2/5 bg-gray-800 border border-gray-700 rounded-md p-2 text-gray-100"
                    />
                    <input
                      type="number"
                      min="0"
                      placeholder="Jumlah"
                      value={defect.quantity}
                      onChange={(e) => {
                        const newDefects = [...defects];
                        newDefects[index].quantity = Number(e.target.value);
                        setDefects(newDefects);
                      }}
                      className="w-1/5 bg-gray-800 border border-gray-700 rounded-md p-2 text-gray-100"
                    />
                    <select
                      value={defect.disposition}
                      onChange={(e) => {
                        const newDefects = [...defects];
                        newDefects[index].disposition = e.target.value;
                        setDefects(newDefects);
                      }}
                      className="w-2/5 bg-gray-800 border border-gray-700 rounded-md p-2 text-gray-100"
                    >
                      <option value="REUSE">Dapat Digunakan Kembali</option>
                      <option value="WASTE">Dibuang (Waste)</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 bg-[#00a0e9] rounded-md text-white hover:bg-[#0088cc] flex items-center"
          >
            <FiCheck className="mr-2" /> Simpan Progress
          </button>
        </div>
      </form>
    </div>
  );
}