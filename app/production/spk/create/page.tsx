// app/dashboard/production/spk/create/page.tsx
'use client';

import DashboardLayout from '@/layouts/DashboardLayout';
import { useState } from 'react';

export default function CreateSPKPage() {
  const [form, setForm] = useState({
    type: 'finish_good',
    productName: '',
    quantity: '',
    startDate: '',
    endDate: '',
    operator: '',
    note: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', form);
    // Kirim ke API atau simpan state di store
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto bg-gray-800 p-6 rounded-lg shadow space-y-6">
        <h1 className="text-2xl font-semibold text-white">Buat SPK Produksi</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Jenis Produksi */}
          <div>
            <label className="block text-sm font-medium mb-1">Jenis Produksi</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 rounded-md p-2 text-white"
            >
              <option value="finish_good">Finish Good</option>
              <option value="semi_finish_good">Semi Finish Good</option>
            </select>
          </div>

          {/* Nama Produk */}
          <div>
            <label className="block text-sm font-medium mb-1">Nama Produk</label>
            <input
              type="text"
              name="productName"
              value={form.productName}
              onChange={handleChange}
              placeholder="Contoh: Tape PE Hitam 48mm"
              className="w-full bg-gray-900 border border-gray-700 rounded-md p-2 text-white"
              required
            />
          </div>

          {/* Jumlah Produksi */}
          <div>
            <label className="block text-sm font-medium mb-1">Jumlah Produksi</label>
            <input
              type="number"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              placeholder="Contoh: 500"
              className="w-full bg-gray-900 border border-gray-700 rounded-md p-2 text-white"
              required
            />
          </div>

          {/* Tanggal Mulai */}
          <div>
            <label className="block text-sm font-medium mb-1">Tanggal Mulai Produksi</label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 rounded-md p-2 text-white"
              required
            />
          </div>

          {/* Tanggal Estimasi Selesai */}
          <div>
            <label className="block text-sm font-medium mb-1">Estimasi Selesai</label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 rounded-md p-2 text-white"
              required
            />
          </div>

          {/* Operator */}
          <div>
            <label className="block text-sm font-medium mb-1">Operator</label>
            <input
              type="text"
              name="operator"
              value={form.operator}
              onChange={handleChange}
              placeholder="Contoh: Budi Santoso"
              className="w-full bg-gray-900 border border-gray-700 rounded-md p-2 text-white"
              required
            />
          </div>

          {/* Catatan (opsional) */}
          <div>
            <label className="block text-sm font-medium mb-1">Catatan Tambahan</label>
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Contoh: Gunakan bahan baku batch #243."
              className="w-full bg-gray-900 border border-gray-700 rounded-md p-2 text-white"
              rows={3}
            />
          </div>

          {/* Tombol Submit */}
          <div className="text-right">
            <button
              type="submit"
              className="bg-[#00a0e9] hover:bg-[#008fcc] text-white px-4 py-2 rounded-md font-medium"
            >
              Simpan SPK
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
