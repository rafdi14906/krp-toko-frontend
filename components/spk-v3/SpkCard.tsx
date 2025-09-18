import Link from 'next/link';
import SpkStatusBadge from './SpkStatusBadge';
import { FiArrowRight, FiClock } from 'react-icons/fi';
import { SPK } from '@/types/spk-v3';

interface SpkCardProps {
  spk: SPK;
}

export default function SpkCard({ spk }: SpkCardProps) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden">
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-lg text-gray-100">{spk.spkNumber}</h3>
            <p className="text-gray-400 text-sm">{spk.product}</p>
          </div>
          <SpkStatusBadge status={spk.status} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div>
            <p className="text-gray-500 text-xs">Jumlah</p>
            <p className="text-gray-100">{spk.quantity} unit</p>
          </div>
          <div>
            <p className="text-gray-500 text-xs">Operator</p>
            <p className="text-gray-100">{spk.assignedOperator}</p>
          </div>
          <div>
            <p className="text-gray-500 text-xs">Batas Waktu</p>
            <p className="text-gray-100 flex items-center">
              <FiClock className="mr-1" /> 
              {spk.deadline.toLocaleDateString('id-ID')}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">Progress</span>
            <span className="text-gray-100">{spk.progress}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-[#00a0e9] h-2 rounded-full" 
              style={{ width: `${spk.progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 px-4 py-3 flex justify-end">
        <Link
          href={`/production-v3/spk/${spk.id}`}
          className="text-[#00a0e9] hover:text-[#0088cc] flex items-center"
        >
          Detail SPK <FiArrowRight className="ml-1" />
        </Link>
      </div>
    </div>
  );
}