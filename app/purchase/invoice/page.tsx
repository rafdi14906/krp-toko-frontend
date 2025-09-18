'use client';
import Button from '@/components/ui/Button';
import DashboardLayout from '@/layouts/DashboardLayout';
import { FiChevronDown, FiPlus, FiMinus, FiCalendar, FiInfo } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext'
import { orderService } from '@/lib/api/purchase/order';
import { coaService } from '@/lib/api/master/coa';
import { ChartOfAccount } from '@/types/master/coa';
import { paymentService } from '@/lib/api/purchase/payment';
import { PaymentForm } from '@/types/purcase/payment';
import { PaymentDetailForm } from '@/types/purcase/payment-detail';
import { useRouter } from 'next/navigation';
import { Contact } from '@/types/master/contact';
import { supplierService } from '@/lib/api/master/supplier';

export default function PurchasePaymentForm() {
  const [vendors, setVendors] = useState<Contact[]>([]);
  const [coAs, setCoAs] = useState<ChartOfAccount[]>([]);
  const [selectedCoA, setSelectedCoA] = useState<ChartOfAccount>({
    id: 0,
    code: '',
    name: 'Silahkan pilih akun',
    type: '',
    parent_id: null,
    is_purchase_payment_account: true,
    children: [],
  });
  const [isCoADropdownOpen, setIsCoADropdownOpen] = useState(false);
  const [bills, setBills] = useState<TableOrderInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingBills, setLoadingBills] = useState(false);
  const { token } = useAuth();
  const route = useRouter();

  // State untuk form
  const [selectedVendor, setSelectedVendor] = useState<Contact>({
    id: 0,
    company: '',
    detail: { address: '' },
    name: 'Silahkan pilih vendor'
  });
  const [isVendorDropdownOpen, setIsVendorDropdownOpen] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailForm[]>([
    {
      purchase_order_id: 0,
      amount: 0
    }
  ])
  const [payment, setPayment] = useState<PaymentForm>({
    payment_date: new Date().toISOString().split('T')[0],
    chart_of_account_id: 0,
    notes: null,
    payments: paymentDetails
  });

  // State untuk error validasi
  const [errors, setErrors] = useState({
    coa: '',
    totalPayment: '',
    vendor: '',
  });

  const fetchVendor = async () => {
    setLoading(true);
    try {
      const param = {
        type: 'vendor',
        has_outstanding_po: true
      };
      const response = await supplierService.getHasOutstandingPO(param, token?.access_token || '');
      if (response && response.length > 0) setVendors(response);
      else {
        setVendors([])
        setSelectedVendor({
          id: 0,
          company: '',
          detail: { address: '' },
          name: 'Belum ada tagihan'
        })
      }
    } catch (err) {
      console.error('Error fetching Vendor list:', err);
    } finally {
      setLoading(false);
    }
  }

  const fetchCoA = async () => {
    setLoading(true);
    try {
      const response = await coaService.getPurchasePaymentCoA(token?.access_token || '');
      if (response) setCoAs(response);
    } catch (err) {
      console.error('Error fetching CoA list:', err);
    } finally {
      setLoading(false);
    }
  }

  const fetchPurchaseOrders = async (supplierId: number) => {
    setLoadingBills(true);
    try {
      const param: any = {
        is_outstanding: true,
        supplier_id: supplierId
      };

      const response = await orderService.get(param, token?.access_token || '');
      const transformedData: TableOrderInvoice[] = response.data.map((po: APIOrderInvoice) => ({
        id: po.id,
        order_number: po.order_number,
        order_date: po.order_date,
        due_date: po.order_date,
        amount: po.grand_total,
        outstanding: po.outstanding,
        selected: false,
        payment_amount: 0,
      }));

      setBills(transformedData);
    } catch (err) {
      console.error('Error fetching purchase orders:', err);
    } finally {
      setLoadingBills(false);
    }
  }

  useEffect(() => {
    if (token) {
      fetchVendor();
      fetchCoA();
    }
  }, [token]);

  // Menghitung total pembayaran
  const totalPayment = bills.reduce(
    (total, bill) => total + (bill.selected ? bill.payment_amount : 0),
    0
  );

  // Menghitung total tagihan
  const totalBill = bills.reduce(
    (total, bill) => total + (bill.selected ? bill.outstanding : 0),
    0
  );

  // Handle perubahan jumlah pembayaran per invoice
  const handlePaymentChange = (id: number, amount: number) => {
    setBills(prevBills =>
      prevBills.map(bill =>
        bill.id === id
          ? {
            ...bill,
            payment_amount: Math.max(0, Math.min(amount, bill.outstanding))
          }
          : bill
      )
    );

    // Reset error total payment saat ada perubahan
    if (errors.totalPayment && amount > 0) {
      setErrors(prev => ({ ...prev, totalPayment: '' }));
    }
  };

  // Handle pemilihan invoice
  const toggleInvoiceSelection = (id: number) => {
    setBills(prevBills =>
      prevBills.map(bill =>
        bill.id === id
          ? {
            ...bill,
            selected: !bill.selected,
            payment_amount: !bill.selected ? bill.outstanding : 0
          }
          : bill
      )
    );

    // Reset error total payment saat memilih invoice
    setErrors(prev => ({ ...prev, totalPayment: '' }));
  };

  // Validasi form sebelum submit
  const validateForm = () => {
    const newErrors = {
      coa: '',
      totalPayment: '',
      vendor: '',
    };

    let isValid = true;

    if (selectedVendor.id === 0) {
      newErrors.vendor = 'Silahkan pilih vendor terlebih dahulu';
      isValid = false;
    }

    if (selectedCoA.id === 0) {
      newErrors.coa = 'Silahkan pilih akun pembayaran';
      isValid = false;
    }

    if (totalPayment <= 0) {
      newErrors.totalPayment = 'Total pembayaran harus lebih dari 0';
      isValid = false;
    }

    if (paymentDetails.length === 0) {
      newErrors.totalPayment = 'Pilih minimal 1 invoice';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChangePurchaseOrder = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const selectedBills = bills.filter(bill => bill.selected);
    const newPaymentDetails: PaymentDetailForm[] = selectedBills.map(bill => ({
      purchase_order_id: bill.id,
      amount: bill.payment_amount
    }));
    
    setPaymentDetails(newPaymentDetails);
  }, [bills]); // Trigger ketika bills berubah

  useEffect(() => {
    setPayment(prev => ({
      ...prev,
      chart_of_account_id: selectedCoA.id
    }));
  }, [selectedCoA]);

  useEffect(() => {
    // Sinkronkan payments
    setPayment(prev => ({
      ...prev,
      payments: paymentDetails
    }));
  }, [paymentDetails]);

  // Handle submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Validasi tambahan: Pastikan minimal ada 1 bill yang dipilih
    if (paymentDetails.length === 0) {
      setErrors(prev => ({ ...prev, totalPayment: 'Pilih minimal 1 invoice' }));
      return;
    }

    setLoading(true);
    try {
      const response = await paymentService.store(payment, token?.access_token || '');
      if (response) {
        alert(`Pembayaran sebesar ${totalPayment.toLocaleString()} berhasil disimpan!`);
        route.push('/purchase/order');
      }
    } catch (err) {
      console.error('Error store payment:', err);
    } finally {
      setLoading(false);
    }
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
                  className={`bg-gray-800 text-white px-4 py-3 rounded-lg flex justify-between items-center cursor-pointer ${errors.vendor ? 'border border-red-500' : ''
                    }`}
                  onClick={() => setIsVendorDropdownOpen(!isVendorDropdownOpen)}
                >
                  <div>
                    <p className="font-medium">
                      {selectedVendor.company
                        ? `${selectedVendor.name} - ${selectedVendor.company}`
                        : selectedVendor.name}
                    </p>
                    <p className="text-sm text-gray-400">{selectedVendor.detail.address}</p>
                  </div>
                  <FiChevronDown />
                </div>

                {errors.vendor && (
                  <p className="text-red-500 text-sm mt-1">{errors.vendor}</p>
                )}

                {isVendorDropdownOpen && (
                  <div className="absolute z-10 w-full bg-gray-800 rounded-lg shadow-lg mt-1 max-h-60 overflow-y-auto">
                    {vendors.map(vendor => (
                      <div
                        key={vendor.id}
                        className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                        onClick={() => {
                          setSelectedVendor(vendor);
                          fetchPurchaseOrders(vendor.id);
                          setIsVendorDropdownOpen(false);
                          handleChangePurchaseOrder
                          setErrors(prev => ({ ...prev, vendor: '' }));
                        }}
                      >
                        <p className="font-medium">
                            {vendor.company
                            ? `${vendor.name} - ${vendor.company}`
                            : vendor.name}
                        </p>
                        <p className="text-sm text-gray-400">{vendor.detail.address}</p>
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
                    value={payment.payment_date}
                    onChange={handleChangePurchaseOrder}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                  />
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Metode Pembayaran */}
            <div>
              <h2 className="text-lg font-medium mb-4">Metode Pembayaran</h2>

              <div className="relative mb-4">
                <label className="block text-sm font-medium mb-2">Dibayar dari</label>
                <div
                  className={`bg-gray-800 text-white px-4 py-3 rounded-lg flex justify-between items-center cursor-pointer ${errors.coa ? 'border border-red-500' : ''
                    }`}
                  onClick={() => setIsCoADropdownOpen(!isCoADropdownOpen)}
                >
                  <div>
                    <p className="font-medium">{selectedCoA.code}</p>
                    <p className="text-sm text-gray-400">{selectedCoA.name}</p>
                  </div>
                  <FiChevronDown />
                </div>

                {errors.coa && (
                  <p className="text-red-500 text-sm mt-1">{errors.coa}</p>
                )}

                {isCoADropdownOpen && (
                  <div className="absolute z-10 w-full bg-gray-800 rounded-lg shadow-lg mt-1 max-h-60 overflow-y-auto">
                    {coAs.map(coA => (
                      <div
                        key={coA.id}
                        className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                        onClick={() => {
                          setSelectedCoA(coA);
                          setIsCoADropdownOpen(false);
                          handleChangePurchaseOrder;
                          setErrors(prev => ({ ...prev, coa: '' }));
                        }}
                      >
                        <p className="font-medium">{coA.code}</p>
                        <p className="text-sm text-gray-400">{coA.name}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Catatan</label>
                <textarea
                  value={payment.notes || ''}
                  onChange={handleChangePurchaseOrder}
                  className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full h-24"
                  placeholder="Tambahkan catatan pembayaran"
                />
              </div>
            </div>
          </div>

          {/* Daftar Invoice */}
          {selectedVendor.id === 0 ? (
            <div className="bg-gray-800 rounded-lg p-8 text-center">
              <FiInfo className="mx-auto text-4xl text-gray-500 mb-4" />
              <h3 className="text-xl font-medium mb-2">Belum ada vendor dipilih</h3>
              <p className="text-gray-400 mb-4">
                Silahkan pilih vendor terlebih dahulu untuk melihat daftar invoice
              </p>
            </div>
          ) : loadingBills ? (
            <div className="bg-gray-800 rounded-lg p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
              <p className="text-gray-400">Memuat invoice...</p>
            </div>
          ) : bills.length === 0 ? (
            <div className="bg-gray-800 rounded-lg p-8 text-center">
              <FiInfo className="mx-auto text-4xl text-gray-500 mb-4" />
              <h3 className="text-xl font-medium mb-2">Tidak ada invoice</h3>
              <p className="text-gray-400">
                Vendor ini tidak memiliki invoice yang belum dibayar.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium">Pilih Invoice</h2>
                  <span className="text-sm text-gray-400">Vendor: {selectedVendor.name}</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-800 text-left">
                        <th className="px-4 py-3">Pilih</th>
                        <th className="px-4 py-3">No. Order</th>
                        <th className="px-4 py-3">Tanggal</th>
                        <th className="px-4 py-3">Jatuh Tempo</th>
                        <th className="px-4 py-3">Outstanding</th>
                        <th className="px-4 py-3">Jumlah Bayar</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bills.map((bill) => (
                        <tr key={bill.id} className="border-b border-gray-800 hover:bg-gray-800">
                          <td className="px-4 py-3">
                            <input
                              type="checkbox"
                              checked={bill.selected}
                              onChange={() => toggleInvoiceSelection(bill.id)}
                              className="rounded bg-gray-700"
                            />
                          </td>
                          <td className="px-4 py-3">{bill.order_number}</td>
                          <td className="px-4 py-3">{bill.order_date}</td>
                          <td className="px-4 py-3">{bill.due_date}</td>
                          <td className="px-4 py-3">Rp {bill.outstanding.toLocaleString()}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              <button
                                type="button"
                                onClick={() => handlePaymentChange(bill.id, bill.payment_amount - 100000)}
                                className="bg-gray-700 p-1 rounded-l"
                                disabled={!bill.selected}
                              >
                                <FiMinus />
                              </button>
                              <input
                                type="number"
                                value={bill.payment_amount}
                                onChange={(e) => handlePaymentChange(bill.id, parseInt(e.target.value) || 0)}
                                className="bg-gray-800 text-center w-24 py-1"
                                disabled={!bill.selected}
                              />
                              <button
                                type="button"
                                onClick={() => handlePaymentChange(bill.id, bill.payment_amount + 100000)}
                                className="bg-gray-700 p-1 rounded-r"
                                disabled={!bill.selected}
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
                      <span>Rp {totalBill.toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between border-t border-gray-700 pt-3">
                      <span className="font-medium">Total Pembayaran:</span>
                      <span className="font-medium text-lg">Rp {totalPayment.toLocaleString()}</span>
                    </div>

                    {/* Tampilkan error total pembayaran */}
                    {errors.totalPayment && (
                      <div className="text-red-500 text-sm mt-2">{errors.totalPayment}</div>
                    )}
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
            </>
          )}
        </form>
      </div>
    </DashboardLayout>
  );
}

export interface TableOrderInvoice {
  id: number;
  order_number: string;
  order_date: string;
  due_date: string;
  amount: number;
  outstanding: number;
  selected: boolean;
  payment_amount: number;
}

export interface APIOrderInvoice {
  id: number;
  order_number: string;
  supplier_id: number;
  order_date: string;
  total: number;
  ppn_value: number;
  grand_total: number;
  outstanding: number;
  paid: number;
  status: string;
  contact: Contact;
}