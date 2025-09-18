'use client';

import { SPKStatus } from '@/types/spk';
import { FiCheck, FiClock, FiAlertCircle } from 'react-icons/fi';

interface SPKStatusBadgeProps {
  status: SPKStatus;
}

export default function SPKStatusBadge({ status }: SPKStatusBadgeProps) {
  const statusConfig = {
    PENDING: {
      color: 'bg-yellow-500/20 text-yellow-400',
      icon: <FiClock className="mr-1" />,
      text: 'Pending'
    },
    IN_PROGRESS: {
      color: 'bg-blue-500/20 text-blue-400',
      icon: <FiClock className="mr-1" />,
      text: 'In Progress'
    },
    COMPLETED: {
      color: 'bg-green-500/20 text-green-400',
      icon: <FiCheck className="mr-1" />,
      text: 'Completed'
    },
    CANCELLED: {
      color: 'bg-red-500/20 text-red-400',
      icon: <FiAlertCircle className="mr-1" />,
      text: 'Cancelled'
    }
  };

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${statusConfig[status].color}`}>
      {statusConfig[status].icon}
      {statusConfig[status].text}
    </div>
  );
}