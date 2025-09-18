import { FiEdit, FiEye, FiInfo, FiTrash2 } from 'react-icons/fi';
import Button from '@/components/ui/Button';
import StatusBadge from './StatusBadge';
import Meta from '@/components/ui/Table/Meta';
import { Pagination } from '@/types/global/pagination';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { OrderProgressStatus } from '@/types/purcase/order';
import EmptyState from '@/components/ui/EmptyState';
import Loading from '@/components/ui/Loading';

interface TableProps {
  purchaseOrders: {
    key: number;
    id: string;
    vendor: string;
    date: string;
    dueDate: string;
    amount: number;
    status: OrderProgressStatus
  }[];
  loading: boolean;
  meta: Pagination;
  onPageChange: (page: number, length: number) => void;
  onDeleteBtnClicked: (id: string | number) => void;
}

export default function Table({ purchaseOrders, loading, meta, onPageChange, onDeleteBtnClicked }: TableProps) {
  const route = useRouter();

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

  const handleButtonAction = (id: number | string, status: OrderProgressStatus, action: 'edit' | 'delete') => {
    if (status !== 'draft') {
      alert(`Purchase order sedang diproses`);
      return;
    }
    if (action === 'edit') {
      handleEdit(id);
    } else if (action === 'delete') {
      handleDelete(id);
    }
  }

  const handleEdit = (id: number | string) => {
    route.push(`/purchase/order/${id}/edit`);
  }

  const handleDelete = (id: number | string) => {
    if (confirm('Anda yakin ingin menghapus?')) {
      onDeleteBtnClicked(id)
    }
  }

  if (loading) {
    return (
      <Loading dataName='Purchase Order'/>
    );
  }

  if (purchaseOrders.length === 0) {
    return (
      <EmptyState
        title='Belum Ada Purchase Order'
        description='Saat ini belum ada data Purchase Order yang tersedia. Silahkan buat baru untuk memulai.'
      />
    )
  }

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
                  <Link
                    className="text-blue-400 hover:text-blue-500"
                    href={`/purchase/order/${po.key}`}
                  >
                    <FiEye size={18} />
                  </Link>
                  <Button
                    className="text-yellow-400 hover:text-yellow-500"
                    onClick={() => handleButtonAction(po.key, po.status, 'edit')}
                  >
                    <FiEdit size={18} />
                  </Button>
                  <Button
                    className="text-red-400 hover:text-red-500"
                    onClick={() => handleButtonAction(po.key, po.status, 'delete')}
                  >
                    <FiTrash2 size={18} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      {meta && (
        <Meta
          pagination={meta}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}