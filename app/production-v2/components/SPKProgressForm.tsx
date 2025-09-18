'use client';

import { useState } from 'react';
import { FiCheck, FiSave } from 'react-icons/fi';

interface SPKProgressFormProps {
  spkId: string;
}

export default function SPKProgressForm({ spkId }: SPKProgressFormProps) {
  const [formData, setFormData] = useState({
    actualOutput: '',
    defects: '0',
    defectReason: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Progress for SPK ${spkId} submitted!`);
    // Reset form
    setFormData({
      actualOutput: '',
      defects: '0',
      defectReason: '',
      notes: ''
    });
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <h2 className="text-lg font-semibold mb-4">Update Progress Produksi</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Hasil Aktual (Output)</label>
          <div className="flex items-center">
            <input
              type="number"
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2"
              value={formData.actualOutput}
              onChange={(e) => setFormData({...formData, actualOutput: e.target.value})}
              required
            />
            <span className="ml-2">pcs</span>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Defect</label>
          <div className="flex items-center">
            <input
              type="number"
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2"
              value={formData.defects}
              onChange={(e) => setFormData({...formData, defects: e.target.value})}
              min="0"
            />
            <span className="ml-2">pcs</span>
          </div>
        </div>
        
        {parseInt(formData.defects) > 0 && (
          <div>
            <label className="block text-sm font-medium mb-1">Alasan Defect</label>
            <input
              type="text"
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2"
              value={formData.defectReason}
              onChange={(e) => setFormData({...formData, defectReason: e.target.value})}
            />
          </div>
        )}
        
        <div>
          <label className="block text-sm font-medium mb-1">Catatan</label>
          <textarea
            className="w-full bg-gray-700 border border-gray-600 rounded-md p-2"
            rows={3}
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
          />
        </div>
        
        <div className="flex justify-end space-x-3">
          <button
            type="submit"
            className="flex items-center px-4 py-2 bg-[#00a0e9] rounded-md hover:bg-[#0088cc]"
          >
            <FiSave className="mr-2" /> Simpan Progress
          </button>
          
          <button
            type="button"
            className="flex items-center px-4 py-2 bg-green-600 rounded-md hover:bg-green-500"
          >
            <FiCheck className="mr-2" /> Selesaikan SPK
          </button>
        </div>
      </form>
    </div>
  );
}