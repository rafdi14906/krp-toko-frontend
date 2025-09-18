'use client';
import StatsCard from '@/components/purchase/receive/StatsCard';
import Table from '@/components/purchase/receive/Table';
import Button from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import DashboardLayout from '@/layouts/DashboardLayout';
import { orderService } from '@/lib/api/purchase/order';
import { APIOrder, OrderProgressStatus, TableOrder } from '@/types/purcase/order';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { FiFileText, FiClock, FiCheckCircle, FiAlertCircle, FiShoppingCart, FiSearch } from 'react-icons/fi';

export default function ReceiveOrderPage() {
  const route = useRouter();
  const { token, logout } = useAuth();
  const [loading, setLoading] = useState<boolean>(false);
  const [pagination, setPagination] = useState({
    page: 1,
    length: 10,
  })
  const progressStatuses: (OrderProgressStatus | 'all')[] = ['all', 'draft', 'partially_received'];
  const [purchaseOrders, setReceiveOrders] = useState<TableOrder[]>([]);
  const [meta, setMeta] = useState<any>(null);

  // Tambahkan state untuk filter
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchInput, setSearchInput] = useState<string>('');

  // Gunakan useCallback untuk memoize fungsi
  const fetchReceiveOrders = useCallback(
    async (page: number, length: number, status: string, search: string) => {
      setLoading(true);
      try {
        const param: any = {
          page: page,
          length: length,
          status: status ? status : ['draft', 'partially_received']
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

        setReceiveOrders(transformedData);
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

  // Handler untuk perubahan status filter
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value;
    setStatusFilter(newStatus);
    // Reset ke halaman 1 saat filter berubah
    fetchReceiveOrders(1, pagination.length, newStatus, searchQuery);
  };

  // Handler untuk pencarian
  const handleSearch = () => {
    setSearchQuery(searchInput);
    // Reset ke halaman 1 saat pencarian berubah
    fetchReceiveOrders(1, pagination.length, statusFilter, searchInput);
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
      fetchReceiveOrders(pagination.page, pagination.length, statusFilter, searchQuery)
    } catch (err) {
      console.log(err)
      console.error('Error fetching purchase orders:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Panggil API dengan parameter awal
    if (token) {
      fetchReceiveOrders(pagination.page, pagination.length, statusFilter, searchQuery);

    }
  }, [fetchReceiveOrders, pagination.page, pagination.length, token]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Receive Order</h1>
        </div>

        {/* Receive Order Table */}
        <div className="bg-gray-900 rounded-lg p-6 shadow">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium">Daftar Purchase Order Outstanding</h2>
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
              fetchReceiveOrders(page, length, statusFilter, searchQuery)
            }
            onDeleteBtnClicked={(id) => processDelete(id)}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}