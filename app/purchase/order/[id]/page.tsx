'use client';

import DashboardLayout from '@/layouts/DashboardLayout';
import { FiArrowLeft, FiPlus, FiSave, FiTrash2 } from 'react-icons/fi';
import Link from 'next/link';
import Select, { SelectOption } from '@/components/ui/Select';
import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { useParams, useRouter } from 'next/navigation';
import { contactService } from '@/lib/api/master/contact';
import { itemService } from '@/lib/api/master/item';
import { ApiShowOrderResponse, Order, OrderStore } from '@/types/purcase/order';
import { OrderItemForm } from '@/types/purcase/order-item';
import { orderService } from '@/lib/api/purchase/order';
import { Contact } from '@/types/master/contact';
import { Item } from '@/types/master/item';

export default function DetailPurchaseOrderPage() {
  const params = useParams();
  const id = params.id as string; // Type casting untuk TypeScript

  const route = useRouter();
  const [vendors, setVendors] = useState<Contact[]>([]);
  const [products, setProducts] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({
    vendor: '',
    orderDate: '',
    dueDate: '',
    items: [
      {
        itemId: '',
        quantity: '',
        global: '',
      }
    ],
  });
  const { token } = useAuth();

  const [purchaseOrderItems, setPurchaseOrderItems] = useState<OrderItemForm[]>([
    { item_id: 0, sku: '-', quantity: 1, unit: '-' }
  ]);

  const [purchaseOrder, setPurchaseOrder] = useState<OrderStore>({
    order_date: new Date().toISOString().split('T')[0],
    due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    supplier_id: 0,
    notes: '',
    purchase_order_items: purchaseOrderItems
  });

  const [orderNumber, setOrderNumber] = useState<string>('');

  const validateForm = () => {
    const itemsErrors = Array(purchaseOrder.purchase_order_items.length)
      .fill(null)
      .map(() => ({ itemId: '', quantity: '', global: '' }));

    const newErrors = {
      vendor: '',
      orderDate: '',
      dueDate: '',
      items: itemsErrors,
    };

    let isValid = true;

    if (purchaseOrder.supplier_id === 0) {
      newErrors.vendor = 'Silahkan pilih vendor terlebih dahulu';
      isValid = false;
    }

    if (purchaseOrder.order_date === "") {
      newErrors.orderDate = 'Silahkan pilih tanggal purchase order';
      isValid = false;
    }

    if (purchaseOrder.due_date === "") {
      newErrors.dueDate = 'Silahkan pilih tanggal jatuh tempo';
      isValid = false;
    }

    if (purchaseOrder.purchase_order_items.length === 0) {
      newErrors.items[0].itemId = 'Pilih minimal 1 item';
      isValid = false;
    }

    if (purchaseOrder.purchase_order_items.length > 0) {
      purchaseOrder.purchase_order_items.forEach((orderItem, index) => {
        if (orderItem.item_id === 0) {
          newErrors.items[index].itemId = 'Silahkan pilih barang';
          newErrors.items[index].global = 'Silahkan periksa kembali barang yang Anda pilih beserta jumlahnya';
          isValid = false;
        }

        if (orderItem.quantity === 0) {
          newErrors.items[index].quantity = 'Jumlah barang tidak boleh nol';
          newErrors.items[index].global = 'Silahkan periksa kembali barang yang Anda pilih beserta jumlahnya';
          isValid = false;
        }
      })
    }

    setErrors(newErrors);
    return isValid;
  };

  const vendorOptions: SelectOption[] = vendors.map(vendor => ({
    label: vendor.company ? `${vendor.name} - ${vendor.company}` : vendor.name,
    value: vendor.id
  }));

  const productOptions: SelectOption[] = products.map(product => ({
    label: product.name,
    value: product.id
  }));

  const fetchVendor = async () => {
    setLoading(true);
    try {
      const response = await contactService.getSuppliers(token?.access_token || '');
      if (response) setVendors(response);
    } catch (err) {
      console.error('Error fetching Vendor list:', err);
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

  const fetchPurchaseOrder = async () => {
    setLoading(true);
    try {
      const response = await orderService.show(id, token?.access_token || '');
      if (response) {
        const data: ApiShowOrderResponse = response;
        const transformedData: OrderItemForm[] = data.purchase_order_items.map((orderItem) => ({
          id: orderItem.id,
          item_id: orderItem.item_id,
          quantity: orderItem.quantity,
          sku: orderItem.item.sku,
          unit: orderItem.item.unit
        }))
        setPurchaseOrderItems(transformedData);
        setPurchaseOrder({
          supplier_id: data.supplier_id,
          order_date: data.order_date,
          due_date: data.due_date,
          notes: data.notes,
          purchase_order_items: purchaseOrderItems
        });
        setOrderNumber(data.order_number);
      }
    } catch (err) {
      console.error('Error fetching purchase order:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleUpdateOrder = async () => {
    if (!validateForm()) {
      return;
    }
    setLoading(true);
    try {
      const response = await orderService.update(id, purchaseOrder, token?.access_token || '');
      if (response) {
        alert(`Purchase order dengan nomor ${orderNumber} berhasil diperbarui.`);
        route.push('/purchase/order');
        return;
      }
    } catch (err) {
      console.error('Error update order:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      fetchVendor();
      fetchProduct();
    }
  }, [token]);

  useEffect(() => {
    // Sinkronkan items ke purchase order
    setPurchaseOrder(prev => ({
      ...prev,
      purchase_order_items: purchaseOrderItems
    }));
  }, [purchaseOrderItems]);

  const handleChangePurchaseOrder = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setPurchaseOrder({ ...purchaseOrder, [e.target.name]: e.target.value });
  };

  const handleSelectChangePurchaseOrder = (name: keyof OrderStore) => (value: string | number) => {
    setPurchaseOrder(prev => ({ ...prev, [name]: value }));
  };

  // Tambah item baru
  const addOrderItem = () => {
    setPurchaseOrderItems(prev => [
      ...prev,
      { item_id: 0, sku: '-', quantity: 1, unit: '-' }
    ]);
    setErrors(prev => ({
      ...prev,
      items: [
        ...prev.items,
        { itemId: '', quantity: '', global: '' }
      ]
    }))
  };

  // Hapus item berdasarkan index
  const removeOrderItem = (index: number) => {
    if (purchaseOrderItems.length <= 1) return; // Minimal 1 item

    setPurchaseOrderItems(prev =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Handle perubahan item
  const handleItemChange = (index: number, field: keyof OrderItemForm, value: any) => {
    setPurchaseOrderItems(prev => {
      const newItems = [...prev];
      newItems[index] = { ...newItems[index], [field]: value };
      return newItems;
    });
  };

  // Handle pilih produk
  const handleSelectProduct = (index: number, productId: number) => {
    const selectedProduct = products.find(p => p.id === productId);

    setPurchaseOrderItems(prev => {
      const newItems = [...prev];
      newItems[index] = {
        ...newItems[index],
        item_id: productId,
        sku: selectedProduct?.sku || '-',
        unit: selectedProduct?.unit || '-'
      };
      return newItems;
    });

    // Reset errors for this specific item
    // Using functional update to ensure we have the latest state
    setErrors(prev => {
      const newItemsErrors = [...prev.items];

      // Reset all errors for this item
      newItemsErrors[index] = {
        itemId: '',
        quantity: '',
        global: ''
      };

      return {
        ...prev,
        items: newItemsErrors
      };
    });
  };

  useEffect(()=> {
    if (token) {
      fetchPurchaseOrder();
    }
  }, [token])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link href="/purchase/order" className="text-gray-400 hover:text-white">
              <FiArrowLeft size={20} />
            </Link>
            <h1 className="text-2xl font-bold">Purchase Order - {orderNumber}</h1>
          </div>
          <div className="flex space-x-3">
            {/* <Button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center">
              Simpan Draft
            </Button> */}
            <Button
              className="bg-[#00a0e9] hover:bg-[#0088cc] text-white px-4 py-2 rounded-lg flex items-center"
              onClick={handleUpdateOrder}
              disabled={true}
            >
              <FiSave className="mr-2" />
              Simpan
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
                    value={purchaseOrder.supplier_id}
                    onChange={handleSelectChangePurchaseOrder('supplier_id')}
                    placeholder="Silahkan pilih..."
                    className={errors.vendor ? 'border border-red-500' : ''}
                    disabled={true}
                  />
                  {errors.vendor && (
                    <p className="text-red-500 text-sm mt-1">{errors.vendor}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Tanggal PO
                  </label>
                  <input
                    type="date"
                    name="order_date"
                    value={purchaseOrder.order_date}
                    onChange={handleChangePurchaseOrder}
                    className={`w-full bg-gray-800 text-white px-4 py-2 rounded-lg  ${errors.orderDate ? 'border border-red-500' : ''}`}
                    disabled={true}
                  />
                  {errors.orderDate && (
                    <p className="text-red-500 text-sm mt-1">{errors.orderDate}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Jatuh Tempo
                  </label>
                  <input
                    type="date"
                    name="due_date"
                    value={purchaseOrder.due_date}
                    onChange={handleChangePurchaseOrder}
                    className={`w-full bg-gray-800 text-white px-4 py-2 rounded-lg ${errors.dueDate ? 'border border-red-500' : ''}`}
                    disabled={true}
                  />
                  {errors.dueDate && (
                    <p className="text-red-500 text-sm mt-1">{errors.dueDate}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Catatan
                  </label>
                  <textarea
                    name="notes"
                    value={purchaseOrder.notes || ''}
                    onChange={handleChangePurchaseOrder}
                    rows={3}
                    className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg"
                    placeholder="Tulis catatan untuk vendor..."
                    disabled={true}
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
                <Button
                  onClick={addOrderItem}
                  className="bg-[#00a0e9] hover:bg-[#0088cc] text-white px-4 py-2 rounded-lg flex items-center"
                  disabled={true}
                >
                  <FiPlus className="mr-2" />
                  Tambah Item
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-700">
                  <thead>
                    <tr>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Nama Barang</th>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider w-40">SKU</th>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider w-20">Jumlah</th>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider w-30">Satuan</th>
                      <th className="px-1 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchaseOrderItems.map((item, index) => (
                      <tr key={index}>
                        <td className="px-1 py-3">
                          <Select
                            options={productOptions}
                            value={item.item_id}
                            onChange={(value) => handleSelectProduct(index, Number(value))}
                            placeholder="Silahkan pilih..."
                            className={`${errors.items[index].global ? 'border border-red-500' : ''}`}
                            disabled={true}
                          />
                          {errors.items[index].global && (
                            <p className="text-red-500 text-sm mt-1">{errors.items[index].global}</p>
                          )}
                        </td>
                        <td className="px-1 py-3">
                          <span className={`w-40 bg-gray-800 text-white px-3 py-2 rounded inline-block ${errors.items[index].global ? 'border border-red-500' : ''}`}>
                            {item.sku}
                          </span>
                          {errors.items[index].global && (
                            <p className="text-red-500 text-sm mt-1">-</p>
                          )}
                        </td>
                        <td className="px-1 py-3">
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              handleItemChange(index, 'quantity', parseInt(e.target.value) || 1)
                            }
                            className={`w-20 bg-gray-800 text-white px-3 py-2 rounded ${errors.items[index].global ? 'border border-red-500' : ''}`}
                            disabled={true}
                          />
                          {errors.items[index].global && (
                            <p className="text-red-500 text-sm mt-1">-</p>
                          )}
                        </td>
                        <td className="px-1 py-3">
                          <span className={`w-20 bg-gray-800 text-white px-3 py-2 rounded inline-block ${errors.items[index].global ? 'border border-red-500' : ''}`}>
                            {item.unit}
                          </span>
                          {errors.items[index].global && (
                            <p className="text-red-500 text-sm mt-1">-</p>
                          )}
                        </td>
                        <td className="px-1 py-3">
                          <Button
                            onClick={() => removeOrderItem(index)}
                            className="text-red-500 hover:text-red-400"
                            disabled={true}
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
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}