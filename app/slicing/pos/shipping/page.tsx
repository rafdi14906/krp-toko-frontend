import DeliveryStatsCard from '@/components/slicing/pos/shipping/DeliveryStatsCard';
import DeliveryTable from '@/components/slicing/pos/shipping/DeliveryTable';
import DashboardLayout from '@/layouts/DashboardLayout';
import { FiTruck, FiClock, FiCheck, FiAlertTriangle, FiPackage } from 'react-icons/fi';

export default function DeliveryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Pengiriman</h1>
          <button className="bg-[#00a0e9] hover:bg-[#0088cc] text-white px-4 py-2 rounded-lg flex items-center">
            <FiTruck className="mr-2" />
            Buat Pengiriman Baru
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <DeliveryStatsCard
            title="Total Pengiriman"
            value="56"
            change={8.3}
            icon={<FiPackage size={24} />}
          />
          <DeliveryStatsCard
            title="Dalam Perjalanan"
            value="18"
            change={-2.1}
            icon={<FiClock size={24} />}
          />
          <DeliveryStatsCard
            title="Terkirim"
            value="32"
            change={15.7}
            icon={<FiCheck size={24} />}
          />
          <DeliveryStatsCard
            title="Bermasalah"
            value="4"
            change={-25.0}
            icon={<FiAlertTriangle size={24} />}
          />
          <DeliveryStatsCard
            title="Belum Diproses"
            value="2"
            change={0}
            icon={<FiPackage size={24} />}
          />
        </div>

        {/* Delivery Table */}
        <div className="bg-gray-900 rounded-lg p-6 shadow">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium">Daftar Pengiriman</h2>
            <div className="flex space-x-4">
              <input
                type="text"
                placeholder="Cari pengiriman..."
                className="bg-gray-800 text-white px-4 py-2 rounded-lg w-64"
              />
              <select className="bg-gray-800 text-white px-4 py-2 rounded-lg">
                <option>Semua Status</option>
                <option>Belum Diproses</option>
                <option>Dalam Perjalanan</option>
                <option>Terkirim</option>
                <option>Bermasalah</option>
              </select>
            </div>
          </div>
          <DeliveryTable />
        </div>
      </div>
    </DashboardLayout>
  );
}