import DashboardLayout from '@/layouts/DashboardLayout';
import StatsCard from '@/components/dashboard/StatsCard';
import ProductionChart from '@/components/dashboard/ProductionChart';
import { FiPackage, FiDollarSign, FiTruck, FiUsers } from 'react-icons/fi';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Produksi"
            value="1,248 Roll"
            change={12.5}
            icon={<FiPackage size={24} />}
          />
          <StatsCard
            title="Pendapatan"
            value="Rp 248,7 Jt"
            change={8.2}
            icon={<FiDollarSign size={24} />}
          />
          <StatsCard
            title="Pengiriman"
            value="84 Kiriman"
            change={-2.3}
            icon={<FiTruck size={24} />}
          />
          <StatsCard
            title="Karyawan Aktif"
            value="32 Orang"
            change={0}
            icon={<FiUsers size={24} />}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-900 rounded-lg p-6 shadow">
            <h3 className="text-lg font-medium mb-4">Produksi Bulan Ini</h3>
            <ProductionChart />
          </div>
          <div className="bg-gray-900 rounded-lg p-6 shadow">
            <h3 className="text-lg font-medium mb-4">Status Inventory</h3>
            <div className="h-64 flex items-center justify-center text-gray-400">
              Chart Inventory (Coming Soon)
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-900 rounded-lg p-6 shadow">
          <h3 className="text-lg font-medium mb-4">Aktivitas Terakhir</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex items-start pb-4 border-b border-gray-600 last:border-0 last:pb-0">
                <div className="p-2 rounded-full bg-[#00a0e9]/10 text-[#00a0e9] mr-3">
                  <FiPackage size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Produksi Tape #{item}00{item}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Selesai diproduksi pada {new Date().toLocaleDateString()}
                  </p>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date().toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}