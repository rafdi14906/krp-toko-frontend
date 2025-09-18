import { FiPackage, FiUser, FiCalendar, FiFlag } from 'react-icons/fi';

interface SpkInfoProps {
  spkId: string;
}

export default function SpkInfo({ spkId }: SpkInfoProps) {
  // Data dummy - nanti diganti dengan fetch API
  const spkData = {
    number: `SPK/${spkId}`,
    date: '2023-11-15',
    supervisor: 'Budi Santoso',
    operator: 'Ahmad Fauzi',
    priority: 'Tinggi',
    items: [
      { name: 'Tape Karet 3M', type: 'Finish Good', target: 100, unit: 'ROLL' },
      { name: 'Double Tape 3M', type: 'Finish Good', target: 100, unit: 'ROLL' }
    ]
  };

  return (
    <div className="bg-gray-700 p-6 rounded-lg shadow">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="flex items-center space-x-3">
          <FiPackage className="text-[#00a0e9] text-xl" />
          <div>
            <p className="text-sm text-gray-400">Nomor SPK</p>
            <p className="font-medium">{spkData.number}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <FiCalendar className="text-[#00a0e9] text-xl" />
          <div>
            <p className="text-sm text-gray-400">Tanggal</p>
            <p className="font-medium">{spkData.date}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <FiUser className="text-[#00a0e9] text-xl" />
          <div>
            <p className="text-sm text-gray-400">Operator</p>
            <p className="font-medium">{spkData.operator}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <FiFlag className="text-[#00a0e9] text-xl" />
          <div>
            <p className="text-sm text-gray-400">Prioritas</p>
            <p className="font-medium">{spkData.priority}</p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-medium mb-2">Item Produksi</h3>
        <div className="bg-gray-800 rounded-md p-4">
          {spkData.items.map((item, index) => (
            <div key={index} className="flex justify-between py-2 border-b border-gray-700 last:border-0">
              <div>
                <p>{item.name}</p>
                <p className="text-sm text-gray-400">{item.type}</p>
              </div>
              <div className="text-right">
                <p>{item.target} {item.unit}</p>
                <p className="text-sm text-gray-400">Target</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}