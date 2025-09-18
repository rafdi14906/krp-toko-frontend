import { getDummySPKList } from '@/data/spk';
import Link from 'next/link';
import { FiPlus } from 'react-icons/fi';
import SPKCard from '../components/SPKCard';

export default function SPKPage() {
  const spkList = getDummySPKList();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Daftar SPK</h1>
        <Link
          href="/production-v2/spk/create"
          className="flex items-center px-4 py-2 bg-[#00a0e9] rounded-md hover:bg-[#0088cc]"
        >
          <FiPlus className="mr-2" /> Buat SPK Baru
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {spkList.map((spk) => (
          <SPKCard 
            key={spk.id} 
            spk={spk} 
            isOperator={true} 
            onTake={(id) => alert(`Taking SPK ${id}`)} 
          />
        ))}
      </div>
    </div>
  );
}