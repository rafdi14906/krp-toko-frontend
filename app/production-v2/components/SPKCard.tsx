'use client';

import { SPK } from '@/types/spk';
import { FiEdit, FiCheck, FiClock, FiAlertCircle } from 'react-icons/fi';
import Link from 'next/link';
import SPKStatusBadge from './SPKStatusBadge';

interface SPKCardProps {
  spk: SPK;
  isOperator?: boolean;
  onTake?: (id: string) => void;
}

export default function SPKCard({ spk, isOperator = false, onTake }: SPKCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-[#00a0e9] transition-colors">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg">{spk.productName}</h3>
          <p className="text-sm text-gray-400">SPK-{spk.id}</p>
        </div>
        <SPKStatusBadge status={spk.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <div>
          <p className="text-gray-400">Quantity</p>
          <p>{spk.quantity} {spk.unit}</p>
        </div>
        <div>
          <p className="text-gray-400">Priority</p>
          <p className="capitalize">{spk.priority}</p>
        </div>
        <div>
          <p className="text-gray-400">Due Date</p>
          <p>{new Date(spk.dueDate).toLocaleDateString()}</p>
        </div>
        <div>
          <p className="text-gray-400">Assigned To</p>
          <p>{spk.assignedTo || 'Unassigned'}</p>
        </div>
      </div>

      <div className="mt-4 flex justify-end space-x-2">
        <Link 
          href={`/dashboard/production/spk/${spk.id}`}
          className="px-3 py-1 bg-gray-700 rounded-md hover:bg-gray-600"
        >
          Details
        </Link>
        
        {isOperator && spk.status === 'PENDING' && (
          <button 
            onClick={() => onTake && onTake(spk.id)}
            className="px-3 py-1 bg-[#00a0e9] rounded-md hover:bg-[#0088cc] flex items-center"
          >
            <FiCheck className="mr-1" /> Take SPK
          </button>
        )}
      </div>
    </div>
  );
}