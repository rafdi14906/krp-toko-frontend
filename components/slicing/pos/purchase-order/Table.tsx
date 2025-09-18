import { FiEdit, FiEye, FiTrash2 } from 'react-icons/fi';
import StatusBadge from './StatusBadge';
import Button from '@/components/ui/Button';

// Sample data - in real app this would come from API
const purchaseOrders = [
  {
    id: 'PO-2023-001',
    vendor: 'PT Bahan Baku Utama',
    date: '2023-10-15',
    dueDate: '2023-11-15',
    amount: 12500000,
    status: 'approved' as 'draft' | 'partially_received' | 'received' | 'closed',
  },
  {
    id: 'PO-2023-002',
    vendor: 'CV Kain Premium',
    date: '2023-10-18',
    dueDate: '2023-11-05',
    amount: 8400000,
    status: 'sent' as 'draft' | 'partially_received' | 'received' | 'closed',
  },
  {
    id: 'PO-2023-003',
    vendor: 'UD Benang Berkualitas',
    date: '2023-10-20',
    dueDate: '2023-11-10',
    amount: 5600000,
    status: 'draft' as 'draft' | 'partially_received' | 'received' | 'closed',
  },
  {
    id: 'PO-2023-004',
    vendor: 'PT Kimia Tekstil',
    date: '2023-10-05',
    dueDate: '2023-10-25',
    amount: 18300000,
    status: 'rejected' as 'draft' | 'partially_received' | 'received' | 'closed',
  },
  {
    id: 'PO-2023-005',
    vendor: 'CV Packaging',
    date: '2023-10-12',
    dueDate: '2023-11-12',
    amount: 3200000,
    status: 'shipped' as 'draft' | 'partially_received' | 'received' | 'closed',
  },
];

export default function Table() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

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
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">No. PO</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Vendor</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Tanggal PO</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Jatuh Tempo</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Total</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {purchaseOrders.map((po) => (
            <tr key={po.id} className="hover:bg-gray-800/50">
              <td className="px-6 py-4 whitespace-nowrap font-medium">{po.id}</td>
              <td className="px-6 py-4 whitespace-nowrap">{po.vendor}</td>
              <td className="px-6 py-4 whitespace-nowrap">{formatDate(po.date)}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={new Date(po.dueDate) < new Date() ? 'text-red-400' : ''}>
                  {formatDate(po.dueDate)}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{formatCurrency(po.amount)}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={po.status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end space-x-3">
                  <Button className="text-blue-400 hover:text-blue-500">
                    <FiEye size={18} />
                  </Button>
                  <Button className="text-yellow-400 hover:text-yellow-500">
                    <FiEdit size={18} />
                  </Button>
                  <Button className="text-red-400 hover:text-red-500">
                    <FiTrash2 size={18} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <div className="text-sm text-gray-400">
          Menampilkan 1 sampai 5 dari 128 hasil
        </div>
        <div className="flex space-x-2">
          <Button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
            Previous
          </Button>
          <Button className="px-3 py-1 rounded bg-[#00a0e9] text-white">
            1
          </Button>
          <Button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
            2
          </Button>
          <Button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
            3
          </Button>
          <Button className="px-3 py-1 rounded bg-gray-800 text-gray-400 hover:bg-gray-700">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}