interface DeliveryStatusBadgeProps {
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'problem';
}

export default function DeliveryStatusBadge({ status }: DeliveryStatusBadgeProps) {
  const statusConfig = {
    pending: {
      text: 'Belum Diproses',
      color: 'bg-gray-500/20 text-gray-300'
    },
    processing: {
      text: 'Dalam Perjalanan',
      color: 'bg-blue-500/20 text-blue-400'
    },
    shipped: {
      text: 'Dikirim',
      color: 'bg-yellow-500/20 text-yellow-400'
    },
    delivered: {
      text: 'Terkirim',
      color: 'bg-green-500/20 text-green-400'
    },
    problem: {
      text: 'Bermasalah',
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