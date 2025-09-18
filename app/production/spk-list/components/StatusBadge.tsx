import { FiClock, FiPlay, FiCheck } from 'react-icons/fi';

interface StatusBadgeProps {
  status: 'pending' | 'in-progress' | 'completed';
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    pending: {
      text: 'Belum Diproses',
      icon: <FiClock className="mr-1" />,
      color: 'bg-gray-500 text-gray-200'
    },
    'in-progress': {
      text: 'Sedang Diproses',
      icon: <FiPlay className="mr-1" />,
      color: 'bg-blue-500/20 text-[#00a0e9]'
    },
    completed: {
      text: 'Selesai',
      icon: <FiCheck className="mr-1" />,
      color: 'bg-green-500/20 text-green-400'
    }
  };

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusConfig[status].color}`}>
      {statusConfig[status].icon}
      {statusConfig[status].text}
    </div>
  );
}