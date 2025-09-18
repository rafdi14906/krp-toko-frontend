interface POStatusBadgeProps {
  status: 'draft' | 'partially_received' | 'received' | 'closed';
}

export default function StatusBadge({ status }: POStatusBadgeProps) {
  const statusConfig = {
    draft: {
      text: 'Draft',
      color: 'bg-gray-500/20 text-gray-300'
    },
    partially_received: {
      text: 'Dikirim Sebagian',
      color: 'bg-blue-500/20 text-blue-400'
    },
    received: {
      text: 'Terkirim',
      color: 'bg-purple-500/20 text-purple-400'
    },
    closed: {
      text: 'Closed',
      color: 'bg-green-500/20 text-green-400'
    },
    cancelled: {
      text: 'Dibatalkan',
      color: 'bg-red-500/20 text-red-400'
    }
  };

  const { text, color } = statusConfig[status];

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${color}`}>
      {text}
    </span>
  );
}