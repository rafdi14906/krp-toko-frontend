'use client';

import DashboardLayout from '@/layouts/DashboardLayout';
import { FiArrowLeft, FiPlus, FiSave, FiTrash2 } from 'react-icons/fi';
import Link from 'next/link';
import Select, { SelectOption } from '@/components/ui/Select';
import { useState } from 'react';
import Button from '@/components/ui/Button';

export default function CreatePurchaseOrderPage() {
  // Dummy data untuk vendor dan barang
  const vendors = [
    { id: 1, name: 'PT Bahan Baku Utama' },
    { id: 2, name: 'CV Kain Premium' },
    { id: 3, name: 'UD Benang Berkualitas' },
    { id: 4, name: 'PT Kimia Tekstil' },
    { id: 5, name: 'CV Packaging' },
  ];

  const vendorOptions: SelectOption[] = [
    { value: 1, label: 'PT Bahan Baku Utama' },
    { value: 2, label: 'CV Kain Premium' },
    { value: 3, label: 'UD Benang Berkualitas' },
    { value: 4, label: 'PT Kimia Tekstil' },
    { value: 5, label: 'CV Packaging' },
  ]

  const products = [
    { id: 1, name: 'Kain Katun 30s', price: 15000 },
    { id: 2, name: 'Kain Denim', price: 25000 },
    { id: 3, name: 'Benang Nilon', price: 5000 },
    { id: 4, name: 'Zipper Metal', price: 3500 },
    { id: 5, name: 'Pewarna Textil', price: 12000 },
  ];

  const productOptions: SelectOption[] = [
    { value: 1, label: 'Kain Katun 30s' },
    { value: 2, label: 'Kain Denim' },
    { value: 3, label: 'Benang Nilon' },
    { value: 4, label: 'Zipper Metal' },
    { value: 5, label: 'Pewarna Textil' },
  ];

  const [vendor, setVendor] = useState<string | number>('')
  const [product, setProduct] = useState<string | number>('')

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link href="/slicing/pos/purchase-order" className="text-gray-400 hover:text-white">
              <FiArrowLeft size={20} />
            </Link>
            <h1 className="text-2xl font-bold">Buat Purchase Order Baru</h1>
          </div>
          <div className="flex space-x-3">
            <Button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center">
              Simpan Draft
            </Button>
            <Button className="bg-[#00a0e9] hover:bg-[#0088cc] text-white px-4 py-2 rounded-lg flex items-center">
              <FiSave className="mr-2" />
              Simpan & Kirim
            </Button>
          </div>
        </div>

        {/* Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Vendor Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gray-900 rounded-lg p-6 shadow">
              <h2 className="text-lg font-medium mb-4">Informasi Vendor</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Pilih Vendor
                  </label>
                  <Select
                    options={vendorOptions}
                    value={vendor}
                    onChange={(val) => setVendor(val)}
                    placeholder="Silahkan pilih..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Tanggal PO
                  </label>
                  <input
                    type="date"
                    className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg"
                    defaultValue={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Jatuh Tempo
                  </label>
                  <input
                    type="date"
                    className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg"
                    defaultValue={new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Catatan
                  </label>
                  <textarea
                    rows={3}
                    className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg"
                    placeholder="Tulis catatan untuk vendor..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-900 rounded-lg p-6 shadow">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium">Item Barang</h2>
                <Button className="bg-[#00a0e9] hover:bg-[#0088cc] text-white px-4 py-2 rounded-lg flex items-center">
                  <FiPlus className="mr-2" />
                  Tambah Item
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-700">
                  <thead>
                    <tr>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Nama Barang</th>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Jumlah</th>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider w-24">Satuan</th>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Harga Satuan</th>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Total</th>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Dummy Item Row */}
                    <tr>
                      <td className="px-1 py-3">
                        <Select
                          options={productOptions}
                          value={product}
                          onChange={(val) => setVendor(val)}
                          placeholder="Silahkan pilih..."
                        />
                      </td>
                      <td className="px-1 py-3">
                        <input
                          type="number"
                          min="1"
                          defaultValue="10"
                          className="w-20 bg-gray-800 text-white px-3 py-2 rounded"
                        />
                      </td>
                      <td className="px-1 py-3">
                        <Select
                          options={[
                            { label: 'Pcs', value: 'pcs' },
                            { label: 'Kg', value: 'kg' },
                          ]}
                          value='Pcs'
                          onChange={(val) => setVendor(val)}
                          className="w-24"
                          placeholder="Silahkan pilih..."
                        />
                      </td>
                      <td className="px-1 py-3">
                        <div className="flex items-center">
                          <span className="mr-1">Rp</span>
                          <input
                            type="number"
                            min="0"
                            defaultValue="15000"
                            className="w-32 bg-gray-800 text-white px-3 py-2 rounded"
                          />
                        </div>
                      </td>
                      <td className="px-1 py-3 font-medium">Rp 150.000</td>
                      <td className="px-1 py-3">
                        <Button className="text-red-500 hover:text-red-400">
                          <FiTrash2 />
                        </Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Summary */}
              <div className="mt-8 flex justify-end">
                <div className="w-64 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Subtotal</span>
                    <span className="font-medium">Rp 150.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">PPN (10%)</span>
                    <span className="font-medium">Rp 15.000</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-gray-700">
                    <span className="text-lg font-medium">Total</span>
                    <span className="text-lg font-bold text-[#00a0e9]">Rp 165.000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}