interface POStatusBadgeProps {
  status: 'draft' | 'sent' | 'approved' | 'rejected' | 'shipped';
}

export default function StatusBadge({ status }: POStatusBadgeProps) {
  const statusConfig = {
    draft: {
      text: 'Draft',
      color: 'bg-gray-500/20 text-gray-300'
    },
    sent: {
      text: 'Dikirim',
      color: 'bg-blue-500/20 text-blue-400'
    },
    approved: {
      text: 'Disetujui',
      color: 'bg-green-500/20 text-green-400'
    },
    rejected: {
      text: 'Ditolak',
      color: 'bg-red-500/20 text-red-400'
    },
    shipped: {
      text: 'Dikirim',
      color: 'bg-purple-500/20 text-purple-400'
    }
  };

  const { text, color } = statusConfig[status];

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${color}`}>
      {text}
    </span>
  );
}