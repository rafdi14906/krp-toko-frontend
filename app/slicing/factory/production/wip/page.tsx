'use client';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { 
  FiPackage, FiUser, FiCalendar, FiFlag, 
  FiSave, FiBox, FiTool, FiAlertTriangle 
} from 'react-icons/fi';

// Komponen untuk input produksi per item
const ProductionItemForm = ({ 
  item, 
  data, 
  onChange 
}: {
  item: ProductionItem;
  data: ProductionItemData;
  onChange: (updatedData: ProductionItemData) => void;
}) => {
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

// Komponen untuk bahan baku per item
const MaterialUsageForm = ({ 
  item, 
  materials, 
  onChange 
}: {
  item: ProductionItem;
  materials: MaterialUsage[];
  onChange: (materials: MaterialUsage[]) => void;
}) => {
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

// Komponen untuk defect per item
const DefectForm = ({ 
  item, 
  defects = [], 
  onChange 
}: {
  item: ProductionItem;
  defects?: Defect[];
  onChange: (defects: Defect[]) => void;
}) => {
  const handleDefectChange = (index: number, field: string, value: any) => {
    const updatedDefects = [...(defects || [])];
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
    onChange([...(defects || []), newDefect]);
  };

  const removeDefect = (index: number) => {
    const updatedDefects = [...(defects || [])];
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

      {(defects || []).map((defect, index) => (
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

// Tipe data untuk struktur produksi
type ProductionItem = {
  id: number;
  name: string;
  target: number;
  unit: string;
  type: string;
  rawMaterial?: string;
};

type ProductionItemData = {
  actualOutput: number;
  goodOutput: number;
  notes: string;
};

type MaterialUsage = {
  id: number;
  name: string;
  stock: number;
  used: number;
  remaining: number;
  unit: string;
};

type Defect = {
  id: number;
  type: string;
  quantity: number;
  notes: string;
};

export default function WipProductionPage() {
  const { spkId } = useParams();
  const [activeTab, setActiveTab] = useState<'production' | 'materials' | 'defects'>('production');
  
  // Data dummy yang diperkaya
  const spkData = {
    id: spkId,
    number: `SPK-${spkId}`,
    date: '2023-11-15',
    supervisor: 'Budi Santoso',
    operator: 'Ahmad Fauzi',
    priority: 'high',
    items: [
      {
        id: 1,
        name: 'Tape 3M',
        target: 100,
        unit: 'ROLL',
        type: 'Finish Good',
        rawMaterial: 'Solasi Rubber, Adhesive'
      },
      {
        id: 2,
        name: 'Solasi Karet 5mm',
        target: 200,
        unit: 'METER',
        type: 'Semi-Finished',
        rawMaterial: 'Karet Mentah, Chemical'
      }
    ],
    status: 'IN_PROGRESS'
  };

  // State untuk data produksi per item
  const [productionData, setProductionData] = useState<Record<number, ProductionItemData>>(
    spkData.items.reduce((acc, item) => {
      acc[item.id] = {
        actualOutput: 0,
        goodOutput: 0,
        notes: ''
      };
      return acc;
    }, {} as Record<number, ProductionItemData>)
  );

  // State untuk bahan baku per item
  const [materialUsage, setMaterialUsage] = useState<Record<number, MaterialUsage[]>>(
    spkData.items.reduce((acc, item) => {
      acc[item.id] = [
        {
          id: 1,
          name: 'Solasi Rubber',
          stock: 50,
          used: 0,
          remaining: 50,
          unit: 'KG'
        },
        {
          id: 2,
          name: 'Adhesive',
          stock: 20,
          used: 0,
          remaining: 20,
          unit: 'L'
        }
      ];
      return acc;
    }, {} as Record<number, MaterialUsage[]>)
  );

  // State untuk defect per item
  const [defects, setDefects] = useState<Record<number, Defect[]>>(() => {
    return spkData.items.reduce((acc, item) => {
      acc[item.id] = [];
      return acc;
    }, {} as Record<number, Defect[]>);
  });

  // State waktu produksi
  const [productionTimes, setProductionTimes] = useState({
    startTime: '',
    endTime: ''
  });

  const handleProductionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi waktu produksi
    if (!productionTimes.startTime || !productionTimes.endTime) {
      alert('Harap isi waktu mulai dan selesai produksi!');
      return;
    }
    
    // Validasi setiap item produksi
    for (const item of spkData.items) {
      const prodData = productionData[item.id];
      if (prodData.actualOutput === 0 || prodData.goodOutput > prodData.actualOutput) {
        alert(`Harap periksa data output untuk item: ${item.name}`);
        return;
      }
      
      // Validasi bahan baku
      const materials = materialUsage[item.id];
      for (const material of materials) {
        if (material.used < 0 || material.remaining < 0) {
          alert(`Penggunaan bahan baku tidak valid untuk: ${material.name}`);
          return;
        }
      }
    }
    
    console.log('Production data saved:', {
      productionTimes,
      productionData,
      materialUsage,
      defects
    });
    alert('Data produksi berhasil disimpan!');
  };

  const handleProductionItemChange = (itemId: number, data: ProductionItemData) => {
    setProductionData({
      ...productionData,
      [itemId]: data
    });
  };

  const handleMaterialChange = (itemId: number, materials: MaterialUsage[]) => {
    setMaterialUsage({
      ...materialUsage,
      [itemId]: materials
    });
  };

  const handleDefectChange = (itemId: number, updatedDefects: Defect[]) => {
    setDefects(prev => ({
      ...prev,
      [itemId]: updatedDefects
    }));
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          Work in Progress: <span className="text-[#00a0e9]">{spkData.number}</span>
        </h1>
        <div className="bg-[#00a0e9]/20 text-[#00a0e9] px-4 py-2 rounded-md text-sm">
          Status: Sedang Diproses
        </div>
      </div>

      {/* Info SPK */}
      <div className="bg-gray-800 p-6 rounded-lg mb-6 border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="flex items-center space-x-3">
            <FiPackage className="text-[#00a0e9] text-xl" />
            <div>
              <p className="text-sm text-gray-400">Nomor SPK</p>
              <p className="font-medium">{spkData.number}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <FiCalendar className="text-[#00a0e9] text-xl" />
            <div>
              <p className="text-sm text-gray-400">Tanggal</p>
              <p>{new Date(spkData.date).toLocaleDateString('id-ID')}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <FiUser className="text-[#00a0e9] text-xl" />
            <div>
              <p className="text-sm text-gray-400">Operator</p>
              <p>{spkData.operator}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <FiFlag className="text-[#00a0e9] text-xl" />
            <div>
              <p className="text-sm text-gray-400">Prioritas</p>
              <p className="capitalize bg-red-500/20 text-red-500 px-2 py-1 rounded-md inline-block">
                {spkData.priority}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-medium mb-2">Item Produksi</h3>
          <div className="bg-gray-700 rounded-md p-4 border border-gray-600">
            {spkData.items.map((item) => (
              <div key={item.id} className="py-3 border-b border-gray-600 last:border-0">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-400">{item.type}</p>
                  </div>
                  <div className="text-right">
                    <p>{item.target} {item.unit}</p>
                    <p className="text-sm text-gray-400">Target</p>
                  </div>
                </div>
                {item.rawMaterial && (
                  <p className="text-sm text-gray-400 mt-1">
                    Bahan: {item.rawMaterial}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-700 mb-6">
        <button
          onClick={() => setActiveTab('production')}
          className={`px-4 py-2 flex items-center ${activeTab === 'production' ? 'border-b-2 border-[#00a0e9] text-[#00a0e9]' : 'text-gray-400 hover:text-gray-300'}`}
        >
          <FiBox className="mr-2" /> Hasil Produksi
        </button>
        <button
          onClick={() => setActiveTab('materials')}
          className={`px-4 py-2 flex items-center ${activeTab === 'materials' ? 'border-b-2 border-[#00a0e9] text-[#00a0e9]' : 'text-gray-400 hover:text-gray-300'}`}
        >
          <FiTool className="mr-2" /> Bahan Baku
        </button>
        <button
          onClick={() => setActiveTab('defects')}
          className={`px-4 py-2 flex items-center ${activeTab === 'defects' ? 'border-b-2 border-[#00a0e9] text-[#00a0e9]' : 'text-gray-400 hover:text-gray-300'}`}
        >
          <FiAlertTriangle className="mr-2" /> Cacat Produksi
        </button>
      </div>

      {/* Tab Content */}
      <form onSubmit={handleProductionSubmit}>
        {activeTab === 'production' && (
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-medium mb-4">Pencatatan Hasil Produksi</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Waktu Mulai
                </label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md"
                  value={productionTimes.startTime}
                  onChange={(e) => setProductionTimes({
                    ...productionTimes,
                    startTime: e.target.value
                  })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Waktu Selesai
                </label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md"
                  value={productionTimes.endTime}
                  onChange={(e) => setProductionTimes({
                    ...productionTimes,
                    endTime: e.target.value
                  })}
                  required
                />
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="font-medium mb-3">Per Item Produksi</h3>
              {spkData.items.map((item) => (
                <ProductionItemForm
                  key={item.id}
                  item={item}
                  data={productionData[item.id]}
                  onChange={(data) => handleProductionItemChange(item.id, data)}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-medium mb-4">Pemakaian Bahan Baku</h2>
            
            <div className="mb-6">
              <h3 className="font-medium mb-3">Per Item Produksi</h3>
              {spkData.items.map((item) => (
                <MaterialUsageForm
                  key={item.id}
                  item={item}
                  materials={materialUsage[item.id] || []}
                  onChange={(materials) => handleMaterialChange(item.id, materials)}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'defects' && (
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-medium mb-4">Laporan Cacat Produksi</h2>
            
            <div className="mb-6">
              <h3 className="font-medium mb-3">Per Item Produksi</h3>
              {spkData.items.map((item) => (
                <DefectForm
                  key={item.id}
                  item={item}
                  defects={defects[item.id] || []}
                  onChange={(updatedDefects) => handleDefectChange(item.id, updatedDefects)}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end mt-6">
          <button
            type="submit"
            className="flex items-center px-6 py-3 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc] transition-colors"
          >
            <FiSave className="mr-2" />
            Simpan Data Produksi
          </button>
        </div>
      </form>
    </div>
  );
}