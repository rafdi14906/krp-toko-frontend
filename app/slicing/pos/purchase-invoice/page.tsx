'use client';
import Button from '@/components/ui/Button';
import DashboardLayout from '@/layouts/DashboardLayout';
import { FiChevronDown, FiPlus, FiMinus, FiCalendar } from 'react-icons/fi';
import { useState } from 'react';

export default function PurchasePaymentForm() {
  // Dummy data untuk vendor
  const vendors = [
    { id: 1, name: 'PT Supplier Maju Jaya', address: 'Jl. Industri No. 123, Jakarta' },
    { id: 2, name: 'CV Bahan Bangunan Sentosa', address: 'Jl. Konstruksi No. 45, Bandung' },
    { id: 3, name: 'UD Elektronik Cemerlang', address: 'Jl. Teknologi No. 67, Surabaya' },
  ];

  // Dummy data untuk invoice
  const invoices = [
    {
      id: 'INV-2023-001',
      date: '2023-10-15',
      dueDate: '2023-11-15',
      amount: 5000000,
      outstanding: 3000000,
      selected: false,
      paymentAmount: 0
    },
    {
      id: 'INV-2023-002',
      date: '2023-10-20',
      dueDate: '2023-11-20',
      amount: 7500000,
      outstanding: 7500000,
      selected: true,
      paymentAmount: 5000000
    },
    {
      id: 'INV-2023-003',
      date: '2023-10-25',
      dueDate: '2023-11-25',
      amount: 12000000,
      outstanding: 8000000,
      selected: false,
      paymentAmount: 0
    },
  ];

  // State untuk form
  const [selectedVendor, setSelectedVendor] = useState(vendors[0]);
  const [paymentDate, setPaymentDate] = useState('2023-11-10');
  const [paymentMethod, setPaymentMethod] = useState('transfer');
  const [reference, setReference] = useState('');
  const [notes, setNotes] = useState('');
  const [invoiceItems, setInvoiceItems] = useState(invoices);
  const [isVendorDropdownOpen, setIsVendorDropdownOpen] = useState(false);

  // Menghitung total pembayaran
  const totalPayment = invoiceItems.reduce(
    (total, item) => total + (item.selected ? item.paymentAmount : 0),
    0
  );

  // Handle perubahan jumlah pembayaran per invoice
  const handlePaymentChange = (id: string, amount: number) => {
    setInvoiceItems(
      invoiceItems.map(item =>
        item.id === id
          ? { ...item, paymentAmount: amount > item.outstanding ? item.outstanding : amount }
          : item
      )
    );
  };

  // Handle pemilihan invoice
  const toggleInvoiceSelection = (id: string) => {
    setInvoiceItems(
      invoiceItems.map(item =>
        item.id === id
          ? { ...item, selected: !item.selected }
          : item
      )
    );
  };

  // Handle submit form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Pembayaran sebesar ${totalPayment.toLocaleString()} berhasil disimpan!`);
    // Di sini biasanya akan ada logika untuk mengirim data ke API
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Pembayaran Pembelian</h1>
        </div>

        {/* Form Pembayaran */}
        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-lg p-6 shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Kolom Kiri: Informasi Vendor */}
            <div>
              <h2 className="text-lg font-medium mb-4">Informasi Vendor</h2>

              <div className="relative mb-4">
                <label className="block text-sm font-medium mb-2">Pilih Vendor</label>
                <div
                  className="bg-gray-800 text-white px-4 py-3 rounded-lg flex justify-between items-center cursor-pointer"
                  onClick={() => setIsVendorDropdownOpen(!isVendorDropdownOpen)}
                >
                  <div>
                    <p className="font-medium">{selectedVendor.name}</p>
                    <p className="text-sm text-gray-400">{selectedVendor.address}</p>
                  </div>
                  <FiChevronDown />
                </div>

                {isVendorDropdownOpen && (
                  <div className="absolute z-10 w-full bg-gray-800 rounded-lg shadow-lg mt-1">
                    {vendors.map(vendor => (
                      <div
                        key={vendor.id}
                        className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                        onClick={() => {
                          setSelectedVendor(vendor);
                          setIsVendorDropdownOpen(false);
                        }}
                      >
                        <p className="font-medium">{vendor.name}</p>
                        <p className="text-sm text-gray-400">{vendor.address}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Tanggal Pembayaran</label>
                <div className="relative">
                  <input
                    type="date"
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                  />
                  <FiCalendar className="absolute right-3 top-3.5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Metode Pembayaran */}
            <div>
              <h2 className="text-lg font-medium mb-4">Metode Pembayaran</h2>

              <div className="grid grid-cols-3 gap-4 mb-4">
                {['tunai', 'transfer', 'giro'].map((method) => (
                  <div
                    key={method}
                    className={`border rounded-lg p-4 text-center cursor-pointer ${paymentMethod === method
                        ? 'border-blue-500 bg-blue-500 bg-opacity-10'
                        : 'border-gray-700 hover:border-gray-500'
                      }`}
                    onClick={() => setPaymentMethod(method)}
                  >
                    {method.charAt(0).toUpperCase() + method.slice(1)}
                  </div>
                ))}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">
                  {paymentMethod === 'giro' ? 'Nomor Giro' :
                    paymentMethod === 'transfer' ? 'Referensi Transfer' : 'Keterangan'}
                </label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                  placeholder={
                    paymentMethod === 'giro' ? 'Masukkan nomor giro' :
                      paymentMethod === 'transfer' ? 'Masukkan referensi transfer' : 'Masukkan keterangan'
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Catatan</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full h-24"
                  placeholder="Tambahkan catatan pembayaran"
                />
              </div>
            </div>
          </div>

          {/* Daftar Invoice */}
          <div className="mb-8">
            <h2 className="text-lg font-medium mb-4">Pilih Invoice</h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-800 text-left">
                    <th className="px-4 py-3">Pilih</th>
                    <th className="px-4 py-3">No. Invoice</th>
                    <th className="px-4 py-3">Tanggal</th>
                    <th className="px-4 py-3">Jatuh Tempo</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Sisa Hutang</th>
                    <th className="px-4 py-3">Jumlah Bayar</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceItems.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-gray-800 hover:bg-gray-800">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={invoice.selected}
                          onChange={() => toggleInvoiceSelection(invoice.id)}
                          className="rounded bg-gray-700"
                        />
                      </td>
                      <td className="px-4 py-3">{invoice.id}</td>
                      <td className="px-4 py-3">{invoice.date}</td>
                      <td className="px-4 py-3">{invoice.dueDate}</td>
                      <td className="px-4 py-3">Rp {invoice.amount.toLocaleString()}</td>
                      <td className="px-4 py-3">Rp {invoice.outstanding.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center">
                          <button
                            type="button"
                            onClick={() => handlePaymentChange(invoice.id, invoice.paymentAmount - 100000)}
                            className="bg-gray-700 p-1 rounded-l"
                            disabled={!invoice.selected}
                          >
                            <FiMinus />
                          </button>
                          <input
                            type="number"
                            value={invoice.paymentAmount}
                            onChange={(e) => handlePaymentChange(invoice.id, parseInt(e.target.value) || 0)}
                            className="bg-gray-800 text-center w-24 py-1"
                            disabled={!invoice.selected}
                          />
                          <button
                            type="button"
                            onClick={() => handlePaymentChange(invoice.id, invoice.paymentAmount + 100000)}
                            className="bg-gray-700 p-1 rounded-r"
                            disabled={!invoice.selected}
                          >
                            <FiPlus />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Ringkasan Pembayaran */}
          <div className="flex justify-end">
            <div className="bg-gray-800 rounded-lg p-6 w-full md:w-1/2">
              <h2 className="text-lg font-medium mb-4">Ringkasan Pembayaran</h2>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Total Tagihan:</span>
                  <span>Rp {totalPayment.toLocaleString()}</span>
                </div>

                <div className="flex justify-between border-t border-gray-700 pt-3">
                  <span className="font-medium">Total Pembayaran:</span>
                  <span className="font-medium text-lg">Rp {totalPayment.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-end space-x-4 mt-8">
                <Button
                  type="button"
                  className="px-6 py-3 bg-[var(--danger)] hover:bg-[var(--danger-hover)]"
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="px-6 py-3 bg-[var(--primary)] hover:bg-[var(--primary-hover)]"
                >
                  Simpan Pembayaran
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}