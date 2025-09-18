import { SPKStatus } from '@/types/spk-v3';

interface SpkStatusBadgeProps {
  status: SPKStatus;
}

export default function SpkStatusBadge({ status }: SpkStatusBadgeProps) {
  const statusStyles = {
    PENDING: 'bg-yellow-500/20 text-yellow-400',
    IN_PROGRESS: 'bg-blue-500/20 text-blue-400',
    COMPLETED: 'bg-green-500/20 text-green-400',
  };

  const statusText = {
    PENDING: 'Pending',
    IN_PROGRESS: 'Dalam Proses',
    COMPLETED: 'Selesai',
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[status]}`}>
      {statusText[status]}
    </span>
  );
}