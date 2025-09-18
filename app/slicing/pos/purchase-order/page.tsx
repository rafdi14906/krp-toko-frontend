import StatsCard from '@/components/dashboard/StatsCard';
import Table from '@/components/slicing/pos/purchase-order/Table';
import DashboardLayout from '@/layouts/DashboardLayout';
import Link from 'next/link';
import { FiFileText, FiClock, FiCheckCircle, FiAlertCircle, FiShoppingCart } from 'react-icons/fi';

export default function PurchaseOrderPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Purchase Order</h1>
          <Link
            href="/slicing/pos/purchase-order/create"
            className="bg-[#00a0e9] hover:bg-[#0088cc] text-white px-4 py-2 rounded-lg flex items-center"
          >
            <FiShoppingCart className="mr-2" />
            Buat PO Baru
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <StatsCard
            title="Total PO"
            value="128"
            change={5.2}
            icon={<FiFileText size={24} />}
          />
          <StatsCard
            title="Dalam Proses"
            value="42"
            change={-3.1}
            icon={<FiClock size={24} />}
          />
          <StatsCard
            title="Disetujui"
            value="68"
            change={12.5}
            icon={<FiCheckCircle size={24} />}
          />
          <StatsCard
            title="Ditolak"
            value="8"
            change={0}
            icon={<FiAlertCircle size={24} />}
          />
          <StatsCard
            title="Belum Dikirim"
            value="10"
            change={-8.3}
            icon={<FiShoppingCart size={24} />}
          />
        </div>

        {/* Purchase Order Table */}
        <div className="bg-gray-900 rounded-lg p-6 shadow">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium">Daftar Purchase Order</h2>
            <div className="flex space-x-4">
              <input
                type="text"
                placeholder="Cari PO..."
                className="bg-gray-800 text-white px-4 py-2 rounded-lg w-64"
              />
              <select className="cursor-pointer bg-gray-800 text-white px-4 py-2 rounded-lg">
                <option>Semua Status</option>
                <option>Draft</option>
                <option>Dikirim</option>
                <option>Disetujui</option>
                <option>Ditolak</option>
              </select>
            </div>
          </div>
          <Table />
        </div>
      </div>
    </DashboardLayout>
  );
}