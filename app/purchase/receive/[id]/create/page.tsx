'use client';

import DashboardLayout from '@/layouts/DashboardLayout';
import { FiArrowLeft, FiCheck, FiPlus, FiSave, FiTrash2, FiX } from 'react-icons/fi';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import { useParams, useRouter } from 'next/navigation';
import { ReceiveForm } from '@/types/purcase/receive';
import { ReceiveItemForm } from '@/types/purcase/receive-item';
import { useAuth } from '@/context/AuthContext';
import { orderService } from '@/lib/api/purchase/order';
import { Order } from '@/types/purcase/order';
import { OrderItem, OrderItemForm } from '@/types/purcase/order-item';
import { itemService } from '@/lib/api/master/item';
import { Item } from '@/types/master/item';
import { SelectOption } from '@/components/ui/Select';
import { orderItemService } from '@/lib/api/purchase/order-item';
import { receiveService } from '@/lib/api/purchase/receive';
import { toastSuccess, toastWarning } from '@/lib/sweetAlert';

export default function CreateReceiveOrderPage() {
  const route = useRouter();
  const params = useParams();
  const poId = params.id as string;

  const { token } = useAuth();

  const [products, setProducts] = useState<Item[]>([]);
  const [purchaseOrder, setPurchaseOrder] = useState<Order>();
  const [receiveItemsForm, setReceiveItemsForm] = useState<ReceiveItemForm[]>([]);
  const [receiveForm, setReceiveForm] = useState<ReceiveForm>({
    purchase_order_id: 0,
    purchase_order_number: '',
    order_date: new Date().toISOString().split('T')[0],
    supplier_name: '',
    notes: '',
    receive_order_items: []
  });

  const productOptions: SelectOption[] = products.map(product => ({
    label: `${product.name} - ${product.sku} [${product.unit}]`,
    value: product.id
  }));

  // State untuk menyimpan nilai input sementara untuk setiap item
  const [currentReceives, setCurrentReceives] = useState<Record<number, number>>({});

  const fetchPurchaseOrder = async () => {
    setLoading(true);
    try {
      const response: Order = await orderService.show(poId, token?.access_token || '');
      if (response) {
        if (!['draft', 'partially_received'].includes(response.status)) {
          toastWarning({ title: `Pesanan pembelian dengan nomor ${response.order_number} sudah diterima semua` });
          route.push('/purchase/receive');
          return;
        }

        const receiveOrderItems: ReceiveItemForm[] = response.purchase_order_items.map((item: OrderItem) => ({
          purchase_order_item_id: item.id,
          quantity: item.quantity,
          item_name: item.item.name,
          item_unit: item.item.unit,
          sku: item.item.sku,
          purchase_order_quantity: item.quantity,
          purchase_order_received: item.receive_order_items.reduce(
            (sum, receivedItem) => sum + receivedItem.quantity,
            0
          )
        }));

        setReceiveItemsForm(receiveOrderItems);
        setReceiveForm({
          purchase_order_number: response.order_number,
          purchase_order_id: response.id,
          supplier_name: response.contact.company ? `${response.contact.name} - ${response.contact.company}` : response.contact.company,
          order_date: new Date().toISOString().split('T')[0],
          notes: '',
          receive_order_items: receiveOrderItems,
        });
        setPurchaseOrder(response);

        // Inisialisasi currentReceives: untuk setiap item, set 0
        const initialCurrentReceives: Record<number, number> = {};
        response.purchase_order_items.forEach((item: OrderItem) => {
          initialCurrentReceives[item.id] = 0;
        });
        setCurrentReceives(initialCurrentReceives);
      }
    } catch (err) {
      console.error('Error fetching purchase order:', err);
    } finally {
      setLoading(false);
    }
  }

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await itemService.getItems(token?.access_token || '');
      if (response) setProducts(response);
    } catch (err) {
      console.error('Error fetching product list:', err);
    } finally {
      setLoading(false);
    }
  }

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchProduct();
      fetchPurchaseOrder();
    }
  }, [token]);

  useEffect(() => {
    // Sinkronkan items ke receive order
    setReceiveForm(prev => ({
      ...prev,
      receive_order_items: receiveItemsForm
    }));
  }, [receiveItemsForm, currentReceives]);

  const handleChangeReceiveForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setReceiveForm({ ...receiveForm, [e.target.name]: e.target.value });
  };

  const handleItemChange = (itemId: number, value: number) => {
    setCurrentReceives(prev => ({
      ...prev,
      [itemId]: value
    }));
  };

  const handleSubmit = async () => {
    // Update receiveItemsForm dengan nilai dari currentReceives
    const updatedItems = receiveItemsForm.map(item => ({
      ...item,
      quantity: currentReceives[item.purchase_order_item_id] || 0
    }));

    const formToSubmit: ReceiveForm = {
      ...receiveForm,
      receive_order_items: updatedItems
    };

    const totalQtyReceived = formToSubmit.receive_order_items.reduce(
      (sum, receivedItem) => sum + receivedItem.quantity,
      0
    )

    if (totalQtyReceived <= 0) {
      toastWarning({ title: 'Gagal menyimpan data. Setidaknya diperlukan 1 quantity penerimaan' });
      return;
    }

    setLoading(true);
    try {
      const response = await receiveService.store(formToSubmit, token?.access_token || '')
      if (response) {
        toastSuccess({ title: `Penerimaan  barang dari order nomor ${formToSubmit.purchase_order_number} berhasil disimpan` });
        route.push('/purchase/receive');
      }
    } catch (error) {
      console.error('Error store receive order', error);
    } finally {
      setLoading(false);
    }
  };

  const [showAddItemPopup, setShowAddItemPopup] = useState(false);
  const [newItem, setNewItem] = useState({
    item_id: 0,
    quantity: 0,
  });

  // Fungsi untuk membuka popup
  const openAddItemPopup = () => {
    setShowAddItemPopup(true);
  };

  // Fungsi untuk menutup popup
  const closeAddItemPopup = () => {
    setShowAddItemPopup(false);
    setNewItem({ item_id: 0, quantity: 0 }); // Reset form
  };

  // Fungsi untuk menambahkan item baru
  const addNewItem = async () => {
    const selectedProduct = products.find(p => p.id === newItem.item_id);

    if (!selectedProduct) {
      toastWarning({ title: 'Silahkan pilih produk terlebih dahulu' });
      return;
    }

    if (newItem.quantity <= 0) {
      toastWarning({ title: 'Jumlah harus lebih dari 0' });
      return;
    }

    const data: OrderItemForm = {
      item_id: newItem.item_id,
      quantity: newItem.quantity,
      unit: selectedProduct.unit,
      sku: selectedProduct.sku
    }

    setLoading(true);
    try {
      const response = await orderItemService.store(receiveForm.purchase_order_id, data, token?.access_token || '');
      if (response) {
        setReceiveItemsForm(prev => [
          ...prev,
          {
            item_name: selectedProduct.name,
            item_unit: selectedProduct.unit,
            sku: selectedProduct.sku,
            purchase_order_item_id: response.id,
            purchase_order_quantity: newItem.quantity,
            purchase_order_received: 0,
            quantity: newItem.quantity
          },
        ])

        // Tambahkan ke currentReceives
        setCurrentReceives(prev => ({
          ...prev,
          [response.id]: newItem.quantity
        }));
      }
    } catch (err) {
      console.error('Error add new item:', err);
    } finally {
      setLoading(false);
    }
    closeAddItemPopup();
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

  if (!loading && !purchaseOrder) {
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
              {receiveForm.purchase_order_number}
            </span>
          </div>
          <div className="flex space-x-3">
            <Button
              className="bg-[var(--secondary)] hover:bg-[var(--secondary-hover)] text-white px-4 py-2 rounded-lg flex items-center"
              onClick={openAddItemPopup}
              disabled={loading}
            >
              <FiPlus className="mr-2" />
              Tambah Item Lainnya
            </Button>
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
                    name="order_date"
                    value={receiveForm.order_date}
                    onChange={handleChangeReceiveForm}
                    className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Vendor
                  </label>
                  <div className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg">
                    {receiveForm.supplier_name}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Catatan Penerimaan
                  </label>
                  <textarea
                    name="notes"
                    value={receiveForm.notes}
                    onChange={handleChangeReceiveForm}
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
                {receiveItemsForm.map((item, index) => {
                  const remaining = item.quantity - item.purchase_order_received;
                  const currentReceive = currentReceives[item.purchase_order_item_id] || 0;

                  return (
                    <div
                      key={index}
                      className="grid grid-cols-4 gap-4 items-center bg-gray-800 p-4 rounded-lg"
                    >
                      <div className="col-span-2">
                        <div className="font-medium">{item.item_name}</div>
                        <div className="text-sm text-gray-400">{item.sku}</div>
                        <div className="text-sm text-gray-400">{item.item_unit}</div>
                      </div>

                      <div className="text-center">
                        <div>{item.quantity}</div>
                        <div className="text-xs text-gray-400">
                          {item.purchase_order_received > 0 && `Telah diterima: ${item.purchase_order_received}`}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          min="0"
                          max={remaining}
                          value={currentReceive}
                          onChange={(e) => {
                            let value = parseInt(e.target.value) || 0;
                            if (value < 0) value = 0;
                            handleItemChange(item.purchase_order_item_id, value);
                          }}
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

        {/* Popup Section */}
        {/* Popup Tambah Item */}
        {showAddItemPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg w-full max-w-md">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium">Tambah Item Lainnya</h3>
                  <button
                    onClick={closeAddItemPopup}
                    className="text-gray-400 hover:text-white"
                  >
                    <FiX size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">
                      Pilih Produk
                    </label>
                    <select
                      value={newItem.item_id}
                      onChange={(e) => setNewItem(prev => ({
                        ...prev,
                        item_id: parseInt(e.target.value)
                      }))}
                      className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg"
                    >
                      <option value="0">Pilih Produk</option>
                      {productOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">
                      Jumlah Diterima
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={newItem.quantity}
                      onChange={(e) => setNewItem(prev => ({
                        ...prev,
                        quantity: parseInt(e.target.value) || 0
                      }))}
                      className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-6">
                  <Button
                    className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded-lg"
                    onClick={closeAddItemPopup}
                  >
                    Batal
                  </Button>
                  <Button
                    className="bg-[#00a0e9] hover:bg-[#0088cc] text-white px-4 py-2 rounded-lg"
                    onClick={addNewItem}
                  >
                    Tambahkan
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}