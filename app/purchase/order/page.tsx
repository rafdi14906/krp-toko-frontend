'use client';
import StatsCard from '@/components/purchase/order/StatsCard';
import Table from '@/components/purchase/order/Table';
import Button from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import DashboardLayout from '@/layouts/DashboardLayout';
import { dashboardPurchaseOrderService } from '@/lib/api/dashboard/purchase/order';
import { orderService } from '@/lib/api/purchase/order';
import { Summary } from '@/types/dashboard/purchase/order';
import { Pagination } from '@/types/global/pagination';
import { APIOrder, OrderProgressStatus, TableOrder } from '@/types/purcase/order';
// import { Order, OrderIndexResponse } from '@/types/purcase/order'; // Perbaiki tipe
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { FaAdjust, FaBoxOpen, FaCheckCircle, FaFlagCheckered, FaInbox, FaPercent } from 'react-icons/fa';
import { FiFileText, FiClock, FiCheckCircle, FiAlertCircle, FiShoppingCart, FiSearch } from 'react-icons/fi';

export default function PurchaseOrderPage() {
  const route = useRouter();
  const { token, logout } = useAuth();
  const [loading, setLoading] = useState<boolean>(false);
  const [pagination, setPagination] = useState({
    page: 1,
    length: 10,
  })
  const progressStatuses: (OrderProgressStatus | 'all')[] = ['all', 'draft', 'partially_received', 'received', 'closed'];
  const [purchaseOrders, setPurchaseOrders] = useState<TableOrder[]>([]);
  const [meta, setMeta] = useState<any>(null);
  const [summary, setSummary] = useState<Summary>({
    totalOrder: 0,
    draft: 0,
    partiallyReceived: 0,
    received: 0,
    closed: 0,
  });

  // Tambahkan state untuk filter
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchInput, setSearchInput] = useState<string>('');

  // Gunakan useCallback untuk memoize fungsi
  const fetchPurchaseOrders = useCallback(
    async (page: number, length: number, status: string, search: string) => {
      setLoading(true);
      try {
        const param: any = {
          page: page,
          length: length,
        };

        if (status) param.status = status;
        if (search) param.search = search;

        const response = await orderService.get(param, token?.access_token || '');
        const transformedData: TableOrder[] = response.data.map((po: APIOrder) => ({
          key: po.id,
          id: po.order_number,
          vendor: po.contact.company ? `${po.contact.name} - ${po.contact.company}` : po.contact.name,
          date: po.order_date,
          dueDate: po.order_date,
          amount: parseFloat(po.grand_total),
          status: po.status as 'draft' | 'partially_received' | 'received' | 'closed',
        }));

        setPurchaseOrders(transformedData);
        setMeta({
          ...response.meta,
          per_page: length,
        });
        setPagination(param);
      } catch (err) {
        console.error('Error fetching purchase orders:', err);
      } finally {
        setLoading(false);
      }
    },
    [token, logout, route]
  );

  const fetchSummaryPurchaseOrders = async () => {
    setLoading(true);
      try {
        const response = await dashboardPurchaseOrderService.summary(token?.access_token || '');
        const data: Summary = {
          totalOrder: response.total_order,
          draft: response.draft,
          partiallyReceived: response.partially_received,
          received: response.received,
          closed: response.closed
        }
        setSummary(data);
      } catch (err) {
        console.error('Error fetching summary purchase order:', err);
      } finally {
        setLoading(false);
      }
  }

  // Handler untuk perubahan status filter
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value;
    setStatusFilter(newStatus);
    // Reset ke halaman 1 saat filter berubah
    fetchPurchaseOrders(1, pagination.length, newStatus, searchQuery);
  };

  // Handler untuk pencarian
  const handleSearch = () => {
    setSearchQuery(searchInput);
    // Reset ke halaman 1 saat pencarian berubah
    fetchPurchaseOrders(1, pagination.length, statusFilter, searchInput);
  };

  // Handler untuk tekan Enter di input search
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const processDelete = async (id: string | number) => {
    setLoading(true);
    try {
      const response = await orderService.delete(id, token?.access_token || '');
      fetchPurchaseOrders(pagination.page, pagination.length, statusFilter, searchQuery)
    } catch (err) {
      console.log(err)
      console.error('Error fetching purchase orders:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      fetchSummaryPurchaseOrders();
    }
  }, [token])

  useEffect(() => {
    // Panggil API dengan parameter awal
    if (token) {
      fetchPurchaseOrders(pagination.page, pagination.length, statusFilter, searchQuery);

    }
  }, [fetchPurchaseOrders, pagination.page, pagination.length, token]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Purchase Order</h1>
          <Link
            href="/purchase/order/create"
            className="bg-[#00a0e9] hover:bg-[#0088cc] text-white px-4 py-2 rounded-lg flex items-center"
          >
            <FiShoppingCart className="mr-2" />
            Buat PO Baru
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Stats akan diupdate setelah API tersedia */}
          <StatsCard
            title="Total Order"
            value={summary.totalOrder.toString()}
            change={0}
            icon={<FiFileText size={24} />}
          />
          {/* Statistik lainnya bisa ditambahkan nanti */}
          <StatsCard
            title="Belum Dikirim"
            value={summary.draft.toString()}
            change={-3.1}
            icon={<FiClock size={24} />}
          />
          <StatsCard
            title="Sebagian Diterima"
            value={summary.partiallyReceived.toString()}
            change={0}
            icon={<FaAdjust size={24} />}
          />
          <StatsCard
            title="Semua Diterima"
            value={summary.received.toString()}
            change={-8.3}
            icon={<FaCheckCircle size={24} />}
          />
          <StatsCard
            title="Pesanan Selesai"
            value={summary.closed.toString()}
            change={12.5}
            icon={<FaFlagCheckered size={24} />}
          />
        </div>

        {/* Purchase Order Table */}
        <div className="bg-gray-900 rounded-lg p-6 shadow">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium">Daftar Purchase Order</h2>
            <div className="flex space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cari PO..."
                  className="bg-gray-800 text-white px-4 py-2 rounded-lg w-64 pl-10"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyUp={handleKeyPress}
                />
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
              </div>
              <select
                className="cursor-pointer bg-gray-800 text-white px-4 py-2 rounded-lg"
                value={statusFilter}
                onChange={handleStatusChange}
              >
                {
                  progressStatuses.map(status => (
                    <option key={status} value={status === 'all' ? '' : status}>
                      {status === 'all' ? 'SEMUA' : status.split('_').join(' ').toUpperCase()}
                    </option>
                  ))
                }
              </select>
              <Button
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                onClick={handleSearch}
              >
                Cari
              </Button>
            </div>
          </div>
          <Table
            purchaseOrders={purchaseOrders}
            loading={loading}
            meta={meta}
            onPageChange={(page, length) =>
              fetchPurchaseOrders(page, length, statusFilter, searchQuery)
            }
            onDeleteBtnClicked={(id) => processDelete(id)}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}