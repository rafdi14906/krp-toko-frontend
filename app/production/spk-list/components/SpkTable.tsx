import Link from 'next/link';
import StatusBadge from './StatusBadge';
import { FiChevronRight, FiClock, FiPlay, FiCheck } from 'react-icons/fi';

interface SpkItem {
  id: string;
  date: string;
  supervisor: string;
  operator: string;
  priority: 'low' | 'normal' | 'high';
  items: Array<{ name: string; target: number; unit: string }>;
  status: 'pending' | 'in-progress' | 'completed';
  progress: number;
}

interface SpkTableProps {
  data: SpkItem[];
}

export default function SpkTable({ data }: SpkTableProps) {
  return (
    <div className="bg-gray-700 rounded-lg shadow overflow-hidden">
      <table className="min-w-full divide-y divide-gray-600">
        <thead className="bg-gray-600">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Nomor SPK</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Tanggal</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Operator</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Item Produksi</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Progress</th>
            <th className="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody className="bg-gray-700 divide-y divide-gray-600">
          {data.map((spk) => (
            <tr key={spk.id} className="hover:bg-gray-600/50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="font-medium text-[#00a0e9]">{spk.id}</div>
                <div className="text-sm text-gray-400">{spk.supervisor}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {new Date(spk.date).toLocaleDateString('id-ID')}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {spk.operator || '-'}
              </td>
              <td className="px-6 py-4">
                {spk.items.map((item, idx) => (
                  <div key={idx} className="text-sm">
                    {item.name} ({item.target} {item.unit})
                  </div>
                ))}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={spk.status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="w-full bg-gray-600 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${
                        spk.status === 'completed' ? 'bg-green-500' : 
                        spk.status === 'in-progress' ? 'bg-[#00a0e9]' : 'bg-gray-500'
                      }`} 
                      style={{ width: `${spk.progress}%` }}
                    ></div>
                  </div>
                  <span className="ml-2 text-sm text-gray-300">{spk.progress}%</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <Link 
                  href={`/production/wip/${spk.id}`}
                  className="text-[#00a0e9] hover:text-[#0088cc] flex items-center justify-end"
                >
                  {spk.status === 'pending' ? (
                    <FiClock className="mr-1" />
                  ) : spk.status === 'in-progress' ? (
                    <FiPlay className="mr-1" />
                  ) : (
                    <FiCheck className="mr-1" />
                  )}
                  <FiChevronRight />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {data.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          Tidak ada data SPK yang ditemukan
        </div>
      )}
    </div>
  );
}