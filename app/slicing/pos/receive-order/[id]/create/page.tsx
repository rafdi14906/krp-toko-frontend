'use client';

import DashboardLayout from '@/layouts/DashboardLayout';
import { FiArrowLeft, FiCheck, FiPlus, FiSave, FiTrash2 } from 'react-icons/fi';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import { useParams, useRouter } from 'next/navigation';
import { ReceiveForm } from '@/types/purcase/receive';
import { ReceiveItemForm } from '@/types/purcase/receive-item';
import { useAuth } from '@/context/AuthContext';
import { orderService } from '@/lib/api/purchase/order';

// Dummy data untuk simulasi
type PurchaseOrder = {
  id: number;
  order_number: string;
  order_date: string;
  due_date: string;
  supplier: { id: number; name: string };
  notes: string;
  items: Array<{
    id: number;
    item_id: number;
    item_name: string;
    quantity: number;
    unit: string;
    received_quantity: number;
  }>;
};

type ReceiveOrderItem = {
  purchase_order_item_id: number;
  quantity: number;
};

export default function CreateReceiveOrderPage() {
  const route = useRouter();
  const params = useParams();
  const poId = params.id as string;

  const [loading, setLoading] = useState(false);

  // Dummy data untuk PO
  const [purchaseOrder, setPurchaseOrder] = useState<PurchaseOrder | null>(null);

  // State untuk penerimaan barang
  const [receiveDate, setReceiveDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState<string>('');
  const [receiveItems, setReceiveItems] = useState<ReceiveOrderItem[]>([]);

  // Load dummy data
  useEffect(() => {
    // Simulasi loading data dari API
    setLoading(true);
    setTimeout(() => {
      setPurchaseOrder({
        id: 1,
        order_number: 'PO-2023-001',
        order_date: '2025-07-15',
        due_date: '2025-08-15',
        supplier: { id: 1, name: 'Vendor Maju Jaya' },
        notes: 'Barang harus dalam kondisi baik',
        items: [
          { id: 1, item_id: 101, item_name: 'Laptop ASUS ROG', quantity: 5, unit: 'unit', received_quantity: 0 },
          { id: 2, item_id: 102, item_name: 'Monitor 24"', quantity: 10, unit: 'unit', received_quantity: 3 },
          { id: 3, item_id: 103, item_name: 'Keyboard Mechanical', quantity: 15, unit: 'pcs', received_quantity: 15 },
        ]
      });
      setLoading(false);
    }, 1000);
  }, [poId]);

  // Inisialisasi receiveItems saat PO data di-load
  useEffect(() => {
    if (purchaseOrder) {
      setReceiveItems(
        purchaseOrder.items.map(item => ({
          purchase_order_item_id: item.id,
          quantity: Math.max(0, item.quantity - item.received_quantity)
        }))
      );
    }
  }, [purchaseOrder]);

  const handleSubmit = () => {
    // Simulasi proses submit
    setLoading(true);
    console.log('Data yang dikirim:', {
      purchase_order_id: poId,
      receive_date: receiveDate,
      notes,
      items: receiveItems
    });

    setTimeout(() => {
      alert('Penerimaan barang berhasil dicatat!');
      route.push('/purchase/receive');
      setLoading(false);
    }, 1500);
  };

  const handleItemChange = (index: number, value: number) => {
    const newItems = [...receiveItems];
    const maxQuantity = purchaseOrder?.items[index]?.quantity! -
      purchaseOrder?.items[index]?.received_quantity!;

    // Validasi tidak boleh melebihi sisa yang harus diterima
    newItems[index].quantity = Math.min(Math.max(value, 0), maxQuantity);
    setReceiveItems(newItems);
  };

  if (loading && !purchaseOrder) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <p>Memuat data purchase order...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!purchaseOrder) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <p>Purchase order tidak ditemukan</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link href="/purchase/receive" className="text-gray-400 hover:text-white">
              <FiArrowLeft size={20} />
            </Link>
            <h1 className="text-2xl font-bold">Penerimaan Barang</h1>
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
              {purchaseOrder.order_number}
            </span>
          </div>
          <div className="flex space-x-3">
            <Button
              className="bg-[#00a0e9] hover:bg-[#0088cc] text-white px-4 py-2 rounded-lg flex items-center"
              onClick={handleSubmit}
              disabled={loading}
            >
              <FiSave className="mr-2" />
              {loading ? 'Menyimpan...' : 'Simpan Penerimaan'}
            </Button>
          </div>
        </div>

        {/* Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - PO Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gray-900 rounded-lg p-6 shadow">
              <h2 className="text-lg font-medium mb-4">Informasi Penerimaan</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Tanggal Penerimaan
                  </label>
                  <input
                    type="date"
                    value={receiveDate}
                    onChange={(e) => setReceiveDate(e.target.value)}
                    className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Vendor
                  </label>
                  <div className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg">
                    {purchaseOrder.supplier.name}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Catatan Penerimaan
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg"
                    placeholder="Tulis catatan penerimaan barang..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-900 rounded-lg p-6 shadow">
              <h2 className="text-lg font-medium mb-4">Daftar Barang Diterima</h2>

              <div className="mb-4 grid grid-cols-4 gap-4 text-sm text-gray-400">
                <div className="col-span-2">Nama Barang</div>
                <div className="text-center">Dipesan</div>
                <div className="text-center">Diterima</div>
              </div>

              <div className="space-y-4">
                {purchaseOrder.items.map((item, index) => {
                  const remaining = item.quantity - item.received_quantity;
                  const received = receiveItems[index]?.quantity || 0;

                  return (
                    <div
                      key={item.id}
                      className="grid grid-cols-4 gap-4 items-center bg-gray-800 p-4 rounded-lg"
                    >
                      <div className="col-span-2">
                        <div className="font-medium">{item.item_name}</div>
                        <div className="text-sm text-gray-400">{item.unit}</div>
                      </div>

                      <div className="text-center">
                        <div>{item.quantity}</div>
                        <div className="text-xs text-gray-400">
                          {item.received_quantity > 0 && `Telah diterima: ${item.received_quantity}`}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          min="0"
                          max={remaining}
                          value={received}
                          onChange={(e) => handleItemChange(index, parseInt(e.target.value) || 0)}
                          className="w-full bg-gray-700 text-white px-3 py-2 rounded text-center"
                        />
                        <span className="text-sm text-gray-400">/ {remaining}</span>

                        {remaining === 0 && (
                          <span className="text-green-500 ml-2">
                            <FiCheck />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}