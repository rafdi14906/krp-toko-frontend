import { FiEye, FiMap, FiPackage } from 'react-icons/fi';
import DeliveryStatusBadge from './DeliveryStatusBadge';

const deliveries = [
  {
    id: 'DEL-2023-001',
    poNumber: 'PO-2023-015',
    vendor: 'PT Bahan Baku Utama',
    date: '2023-11-05',
    estimateDate: '2023-11-07',
    items: 12,
    status: 'delivered' as 'pending' | 'processing' | 'shipped' | 'delivered' | 'problem',
  },
  {
    id: 'DEL-2023-002',
    poNumber: 'PO-2023-018',
    vendor: 'CV Kain Premium',
    date: '2023-11-08',
    estimateDate: '2023-11-10',
    items: 8,
    status: 'processing' as 'pending' | 'processing' | 'shipped' | 'delivered' | 'problem',
  },
  {
    id: 'DEL-2023-003',
    poNumber: 'PO-2023-022',
    vendor: 'UD Benang Berkualitas',
    date: '2023-11-10',
    estimateDate: '2023-11-12',
    items: 5,
    status: 'pending' as 'pending' | 'processing' | 'shipped' | 'delivered' | 'problem',
  },
  {
    id: 'DEL-2023-004',
    poNumber: 'PO-2023-025',
    vendor: 'PT Kimia Tekstil',
    date: '2023-11-03',
    estimateDate: '2023-11-05',
    items: 15,
    status: 'problem' as 'pending' | 'processing' | 'shipped' | 'delivered' | 'problem',
  },
  {
    id: 'DEL-2023-005',
    poNumber: 'PO-2023-028',
    vendor: 'CV Packaging',
    date: '2023-11-12',
    estimateDate: '2023-11-15',
    items: 3,
    status: 'shipped' as 'pending' | 'processing' | 'shipped' | 'delivered' | 'problem',
  },
];

export default function DeliveryTable() {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-700">
        <thead>
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">No. Pengiriman</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">No. PO</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Vendor</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Tanggal Kirim</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Estimasi Sampai</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Item</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {deliveries.map((delivery) => (
            <tr key={delivery.id} className="hover:bg-gray-800/50">
              <td className="px-6 py-4 whitespace-nowrap font-medium">{delivery.id}</td>
              <td className="px-6 py-4 whitespace-nowrap">{delivery.poNumber}</td>
              <td className="px-6 py-4 whitespace-nowrap">{delivery.vendor}</td>
              <td className="px-6 py-4 whitespace-nowrap">{formatDate(delivery.date)}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={new Date(delivery.estimateDate) < new Date() ? 'text-red-400' : ''}>
                  {formatDate(delivery.estimateDate)}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{delivery.items} item</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <DeliveryStatusBadge status={delivery.status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end space-x-3">
                  <button className="text-gray-400 hover:text-blue-500">
                    <FiEye size={18} />
                  </button>
                  <button className="text-gray-400 hover:text-green-500">
                    <FiMap size={18} />
                  </button>
                  <button className="text-gray-400 hover:text-yellow-500">
                    <FiPackage size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <div className="text-sm text-gray-400">
          Menampilkan 1 sampai 5 dari 56 hasil
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
            Previous
          </button>
          <button className="px-3 py-1 rounded bg-[#00a0e9] text-white">
            1
          </button>
          <button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
            2
          </button>
          <button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
            3
          </button>
          <button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}