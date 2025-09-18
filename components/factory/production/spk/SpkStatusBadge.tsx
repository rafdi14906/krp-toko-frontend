import { WorkOrderStatus } from "@/types/factory/production/spk/work-order";

interface SpkStatusBadgeProps {
  status: WorkOrderStatus;
}

export default function SpkStatusBadge({ status }: SpkStatusBadgeProps) {
  const statusStyles = {
    pending: 'bg-yellow-500/20 text-yellow-400',
    in_progress: 'bg-blue-500/20 text-blue-400',
    completed: 'bg-green-500/20 text-green-400',
    cancelled: 'bg-red-500/20 text-red-400',
  };

  const statusText = {
    pending: 'Pending',
    in_progress: 'Dalam Proses',
    completed: 'Selesai',
    cancelled: 'Batal',
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[status]}`}>
      {statusText[status]}
    </span>
  );
}