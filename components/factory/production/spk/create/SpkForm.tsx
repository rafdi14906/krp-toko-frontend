'use client';

import { WorkOrderPriority } from '@/types/factory/production/spk/work-order';
import { User } from '@/types/master/user';
import { useState } from 'react';
import { FiCalendar, FiChevronDown, FiUser } from 'react-icons/fi';

interface SpkFormProps {
  spkData: {
    spkNumber: string;
    date: string;
    supervisor: string;
    operator: string;
    priority: 'low' | 'normal' | 'high';
    notes: string;
  };
  setSpkData: React.Dispatch<React.SetStateAction<any>>;
}

export default function SpkForm({ spkData, setSpkData }: SpkFormProps) {
  // Generate SPK Number (contoh: SPK/2023/001)
  const generateSpkNumber = () => {
    // const year = new Date().getFullYear();
    // const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    // return `SPK/${year}/${randomNum}`;
    return "Auto Generated";
  };

  const priorities: WorkOrderPriority[] = ["low", "medium", "high"];
  const [operator, setOperator] = useState<User>();

  return (
    <div className="bg-gray-900 p-6 rounded-lg shadow">
      <h2 className="text-lg font-medium mb-4">Data SPK</h2>

      <div className="space-y-4">
        {/* Nomor SPK */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Nomor SPK
          </label>
          <div className="flex">
            <input
              type="text"
              className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={spkData.spkNumber || generateSpkNumber()}
              onChange={(e) => setSpkData({ ...spkData, spkNumber: e.target.value })}
              readOnly
            />
          </div>
        </div>

        {/* Tanggal */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Tanggal
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiCalendar className="text-gray-100" />
            </div>
            <input
              type="date"
              className="pl-10 w-full px-3 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              value={spkData.date}
              onChange={(e) => setSpkData({ ...spkData, date: e.target.value })}
            />
          </div>
        </div>

        {/* Supervisor */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Supervisor
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
            value={spkData.supervisor}
            readOnly
          />
        </div>

        {/* Operator */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Operator <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiUser className="text-gray-400" />
            </div>
            <div className="relative w-full">
              <select
                className="w-full px-2 pr-10 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md appearance-none focus:ring-2 focus:ring-[#00a0e9] focus:border-[#00a0e9] text-gray-100"
                value={spkData.operator}
                onChange={(e) => setSpkData({ ...spkData, operator: e.target.value })}
              >
                <option value="1">Budi</option>
                <option value="2">Doni</option>
                <option value="3">Monza</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
                <FiChevronDown className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Prioritas */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Prioritas
          </label>
          <div className="relative w-full">
            <select
              className="w-full px-2 pr-10 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md appearance-none focus:ring-2 focus:ring-[#00a0e9] focus:border-[#00a0e9] text-gray-100"
              value={spkData.priority}
              onChange={(e) => setSpkData({ ...spkData, priority: e.target.value })}
            >
              {priorities.map(priority => (
                <option
                  key={priority}
                  value={priority}>
                    {priority.toUpperCase()}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
              <FiChevronDown className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Catatan */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Catatan
          </label>
          <textarea
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-md focus:ring-[#00a0e9] focus:border-[#00a0e9]"
            rows={3}
            value={spkData.notes}
            onChange={(e) => setSpkData({ ...spkData, notes: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}