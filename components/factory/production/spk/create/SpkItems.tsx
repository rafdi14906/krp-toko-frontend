'use client';

import Button from '@/components/ui/Button';
import { useState } from 'react';
import { FiChevronDown, FiEdit, FiPlus, FiSave, FiTrash2, FiX } from 'react-icons/fi';

interface RawMaterial {
  id: string;
  materialId: string;
  materialName: string;
  quantity: number;
  uom: 'KG' | 'METER' | 'PCS';
}

interface ProductionItem {
  id: string;
  productId: string;
  productName: string;
  type: 'finish' | 'semi-finish';
  quantity: number;
  uom: 'ROLL' | 'METER' | 'PCS';
  rawMaterials: RawMaterial[];
}

interface SpkItemsProps {
  items: ProductionItem[];
  setItems: React.Dispatch<React.SetStateAction<ProductionItem[]>>;
}

export default function SpkItems({ items, setItems }: SpkItemsProps) {
  // State untuk item baru
  const [newItem, setNewItem] = useState<Omit<ProductionItem, 'id'>>({
    productId: '',
    productName: '',
    type: 'finish',
    quantity: 1,
    uom: 'ROLL',
    rawMaterials: [],
  });

  // State untuk bahan baku baru
  const [newRawMaterial, setNewRawMaterial] = useState<Omit<RawMaterial, 'id'>>({
    materialId: '',
    materialName: '',
    quantity: 1,
    uom: 'KG',
  });

  // State untuk editing bahan baku
  const [editingMaterial, setEditingMaterial] = useState<{
    itemId: string;
    materialId: string;
  } | null>(null);

  // Menambah item produksi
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
        rawMaterials: [...newItem.rawMaterials],
      },
    ]);

    // Reset form
    setNewItem({
      productId: '',
      productName: '',
      type: 'finish',
      quantity: 1,
      uom: 'ROLL',
      rawMaterials: [],
    });
  };

  // Menghapus item produksi
  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Menambah bahan baku ke item baru (belum disimpan)
  const addRawMaterialToNewItem = () => {
    if (!newRawMaterial.materialId || !newRawMaterial.materialName) {
      alert('Harap isi nama bahan baku dan ID!');
      return;
    }

    setNewItem({
      ...newItem,
      rawMaterials: [
        ...newItem.rawMaterials,
        {
          ...newRawMaterial,
          id: Date.now().toString(),
        },
      ],
    });

    // Reset form bahan baku
    setNewRawMaterial({
      materialId: '',
      materialName: '',
      quantity: 1,
      uom: 'KG',
    });
  };

  // Menghapus bahan baku dari item baru (belum disimpan)
  const removeRawMaterialFromNewItem = (id: string) => {
    setNewItem({
      ...newItem,
      rawMaterials: newItem.rawMaterials.filter((rm) => rm.id !== id),
    });
  };

  // Menambah bahan baku ke item yang sudah ada
  const addRawMaterialToItem = (itemId: string) => {
    if (!newRawMaterial.materialId || !newRawMaterial.materialName) {
      alert('Harap isi nama bahan baku dan ID!');
      return;
    }

    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            rawMaterials: [
              ...item.rawMaterials,
              {
                ...newRawMaterial,
                id: Date.now().toString(),
              },
            ],
          };
        }
        return item;
      })
    );

    // Reset form bahan baku
    setNewRawMaterial({
      materialId: '',
      materialName: '',
      quantity: 1,
      uom: 'KG',
    });
  };

  // Memulai edit bahan baku
  const startEditingMaterial = (itemId: string, materialId: string) => {
    setEditingMaterial({ itemId, materialId });
  };

  // Membatalkan edit
  const cancelEditing = () => {
    setEditingMaterial(null);
  };

  // Menyimpan perubahan bahan baku
  const saveMaterialEdit = (itemId: string, materialId: string, updatedMaterial: RawMaterial) => {
    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            rawMaterials: item.rawMaterials.map((rm) =>
              rm.id === materialId ? updatedMaterial : rm
            ),
          };
        }
        return item;
      })
    );
    setEditingMaterial(null);
  };

  // Menghapus bahan baku dari item yang sudah ada
  const removeRawMaterialFromItem = (itemId: string, materialId: string) => {
    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            rawMaterials: item.rawMaterials.filter((rm) => rm.id !== materialId),
          };
        }
        return item;
      })
    );
  };

  return (
    <div className="bg-gray-900 p-6 rounded-lg shadow">
      <h2 className="text-lg font-medium mb-4">Item Produksi</h2>

      {/* Form Tambah Item */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Nama Produk <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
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
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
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
              className="w-full px-2 pr-10 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md appearance-none focus:ring-2 focus:ring-[#00a0e9] focus:border-[#00a0e9] text-gray-100"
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
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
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
              className="w-full px-2 pr-10 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md appearance-none focus:ring-2 focus:ring-[#00a0e9] focus:border-[#00a0e9] text-gray-100"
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

      {/* Form Tambah Bahan Baku untuk Item Baru */}
      <div className="bg-gray-800 p-4 rounded-lg mb-6">
        <h3 className="text-md font-medium mb-3">Tambah Bahan Baku untuk Item Ini</h3>
        <div className="grid grid-cols-1 md:grid-cols-10 gap-4">
          <div className="md:col-span-4">
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Nama Bahan Baku <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={newRawMaterial.materialName}
              onChange={(e) =>
                setNewRawMaterial({ ...newRawMaterial, materialName: e.target.value })
              }
              placeholder="Nama bahan baku"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-1">
              ID Bahan Baku
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={newRawMaterial.materialId}
              onChange={(e) =>
                setNewRawMaterial({ ...newRawMaterial, materialId: e.target.value })
              }
              placeholder="ID"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Jumlah
            </label>
            <input
              type="number"
              min="1"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={newRawMaterial.quantity}
              onChange={(e) =>
                setNewRawMaterial({
                  ...newRawMaterial,
                  quantity: parseInt(e.target.value) || 1,
                })
              }
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Satuan
            </label>
            <div className="relative w-full">
              <select
                className="w-full px-2 pr-10 py-2 bg-gray-700 border border-gray-600 text-gray-100 rounded-md appearance-none focus:ring-2 focus:ring-[#00a0e9] focus:border-[#00a0e9]"
                value={newRawMaterial.uom}
                onChange={(e) =>
                  setNewRawMaterial({
                    ...newRawMaterial,
                    uom: e.target.value as 'KG' | 'METER' | 'PCS',
                  })
                }
              >
                <option value="KG">KG</option>
                <option value="METER">METER</option>
                <option value="PCS">PCS</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
                <FiChevronDown className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Tombol Tambah Bahan Baku untuk Item Baru */}
        <Button
          onClick={addRawMaterialToNewItem}
          className="mt-3 flex items-center px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <FiPlus className="mr-1" />
          Tambah Bahan Baku
        </Button>

        {/* Daftar Bahan Baku Sementara untuk Item Baru */}
        {newItem.rawMaterials.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Bahan Baku untuk Item Ini:</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-gray-750">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Bahan Baku
                    </th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Jumlah
                    </th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-gray-800 divide-y divide-gray-700">
                  {newItem.rawMaterials.map((rm) => (
                    <tr key={rm.id}>
                      <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-200">
                        {rm.materialName}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-400">
                        {rm.materialId}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-200">
                        {rm.quantity} {rm.uom}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap text-sm">
                        <Button
                          onClick={() => removeRawMaterialFromNewItem(rm.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <FiTrash2 />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Tombol Tambah Item */}
      <Button
        onClick={addItem}
        className="flex items-center px-4 py-2 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc] transition-colors mb-6"
      >
        <FiPlus className="mr-2" />
        Tambah Item
      </Button>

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
            <tbody className="bg-gray-900 divide-y divide-gray-600">
              {items.map((item, key) => (
                <>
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
                        className={`px-2 py-1 text-xs rounded-full ${item.type === 'finish'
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
                      <Button
                        onClick={() => removeItem(item.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <FiTrash2 />
                      </Button>
                    </td>
                  </tr>
                  <tr className="bg-gray-800">
                    <td colSpan={4} className="px-4 py-3">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="text-sm font-medium">Bahan Baku:</h3>
                        <Button
                          onClick={() => addRawMaterialToItem(item.id)}
                          className="flex items-center text-xs px-2 py-1 bg-green-600 hover:bg-green-700 rounded"
                        >
                          <FiPlus className="mr-1" /> Tambah Bahan
                        </Button>
                      </div>

                      {item.rawMaterials.length > 0 ? (
                        <table className="w-full bg-gray-750 rounded">
                          <thead>
                            <tr>
                              <th className="px-3 py-1 text-left text-xs text-gray-300">Bahan Baku</th>
                              <th className="px-3 py-1 text-left text-xs text-gray-300">ID</th>
                              <th className="px-3 py-1 text-left text-xs text-gray-300">Jumlah</th>
                              <th className="px-3 py-1 text-left text-xs text-gray-300">Aksi</th>
                            </tr>
                          </thead>
                          <tbody>
                            {item.rawMaterials.map((rm) => (
                              <tr key={rm.id} className="border-b border-gray-700">
                                {editingMaterial?.itemId === item.id &&
                                  editingMaterial?.materialId === rm.id ? (
                                  // Edit mode
                                  <>
                                    <td className="px-3 py-2">
                                      <input
                                        type="text"
                                        className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-sm"
                                        value={rm.materialName}
                                        onChange={(e) =>
                                          saveMaterialEdit(item.id, rm.id, {
                                            ...rm,
                                            materialName: e.target.value,
                                          })
                                        }
                                      />
                                    </td>
                                    <td className="px-3 py-2">
                                      <input
                                        type="text"
                                        className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-sm"
                                        value={rm.materialId}
                                        onChange={(e) =>
                                          saveMaterialEdit(item.id, rm.id, {
                                            ...rm,
                                            materialId: e.target.value,
                                          })
                                        }
                                      />
                                    </td>
                                    <td className="px-3 py-2">
                                      <div className="flex">
                                        <input
                                          type="number"
                                          min="1"
                                          className="w-16 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-sm"
                                          value={rm.quantity}
                                          onChange={(e) =>
                                            saveMaterialEdit(item.id, rm.id, {
                                              ...rm,
                                              quantity: parseInt(e.target.value) || 1,
                                            })
                                          }
                                        />
                                        <select
                                          className="ml-2 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-sm"
                                          value={rm.uom}
                                          onChange={(e) =>
                                            saveMaterialEdit(item.id, rm.id, {
                                              ...rm,
                                              uom: e.target.value as any,
                                            })
                                          }
                                        >
                                          <option value="KG">KG</option>
                                          <option value="METER">METER</option>
                                          <option value="PCS">PCS</option>
                                        </select>
                                      </div>
                                    </td>
                                    <td className="px-3 py-2">
                                      <div className="flex space-x-2">
                                        <Button
                                          onClick={() =>
                                            saveMaterialEdit(item.id, rm.id, rm)
                                          }
                                          className="text-green-400 hover:text-green-300"
                                        >
                                          <FiSave />
                                        </Button>
                                        <Button
                                          onClick={cancelEditing}
                                          className="text-gray-400 hover:text-gray-300"
                                        >
                                          <FiX />
                                        </Button>
                                      </div>
                                    </td>
                                  </>
                                ) : (
                                  // View mode
                                  <>
                                    <td className="px-3 py-2 text-sm text-gray-200">
                                      {rm.materialName}
                                    </td>
                                    <td className="px-3 py-2 text-sm text-gray-400">
                                      {rm.materialId}
                                    </td>
                                    <td className="px-3 py-2 text-sm text-gray-200">
                                      {rm.quantity} {rm.uom}
                                    </td>
                                    <td className="px-3 py-2">
                                      <div className="flex space-x-2">
                                        <Button
                                          onClick={() =>
                                            startEditingMaterial(item.id, rm.id)
                                          }
                                          className="text-blue-400 hover:text-blue-300"
                                        >
                                          <FiEdit />
                                        </Button>
                                        <Button
                                          onClick={() =>
                                            removeRawMaterialFromItem(item.id, rm.id)
                                          }
                                          className="text-red-400 hover:text-red-300"
                                        >
                                          <FiTrash2 />
                                        </Button>
                                      </div>
                                    </td>
                                  </>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <p className="text-gray-400 text-sm py-2">
                          Belum ada bahan baku untuk item ini
                        </p>
                      )}
                    </td>
                  </tr>
                </>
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