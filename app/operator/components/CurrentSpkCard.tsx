// components/CurrentSpkCard.tsx
import { FiPackage, FiUser, FiCalendar, FiFlag } from 'react-icons/fi';
import ProgressBar from './ProgressBar';
import Link from 'next/link';

export default function CurrentSpkCard({ spk }) {
  return (
    <div className="bg-gray-700 p-6 rounded-lg shadow">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-xl font-medium flex items-center">
          <FiPackage className="mr-2 text-[#00a0e9]" />
          SPK Aktif: {spk.number}
        </h2>
        <span className="bg-[#00a0e9]/20 text-[#00a0e9] px-3 py-1 rounded-full text-sm">
          Sedang Berjalan
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="flex items-center space-x-3">
          <FiCalendar className="text-[#00a0e9] text-xl" />
          <div>
            <p className="text-sm text-gray-400">Tanggal</p>
            <p>{new Date(spk.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <FiFlag className="text-[#00a0e9] text-xl" />
          <div>
            <p className="text-sm text-gray-400">Prioritas</p>
            <p className="capitalize">{spk.priority.toLowerCase()}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <FiUser className="text-[#00a0e9] text-xl" />
          <div>
            <p className="text-sm text-gray-400">Supervisor</p>
            <p>{spk.supervisor.name}</p>
          </div>
        </div>
      </div>

      <ProgressBar progress={spk.progress} />

      <div className="mt-6">
        <h3 className="font-medium mb-2">Item Produksi</h3>
        <div className="bg-gray-800 rounded-md p-4">
          {spk.items.map((item, index) => (
            <div key={index} className="flex justify-between py-2 border-b border-gray-700 last:border-0">
              <div>
                <p>{item.name}</p>
                <p className="text-sm text-gray-400">{item.type}</p>
              </div>
              <div className="text-right">
                <p>{item.target} {item.unit}</p>
                <p className="text-sm text-gray-400">Target</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Link
          href={`/dashboard/production/wip/${spk.id}`}
          className="px-4 py-2 bg-[#00a0e9] text-white rounded-md hover:bg-[#0088cc]"
        >
          Lanjutkan Produksi
        </Link>
      </div>
    </div>
  );
}