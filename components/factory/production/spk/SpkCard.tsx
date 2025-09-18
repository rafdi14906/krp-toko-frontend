import Link from 'next/link';
import SpkStatusBadge from './SpkStatusBadge';
import { FiArrowRight, FiClock } from 'react-icons/fi';
import { WorkOrder } from '@/types/factory/production/spk/work-order';

interface SpkCardProps {
    spk: WorkOrder;
}

export default function SpkCard({ spk }: SpkCardProps) {
    console.log('SPKCard', spk)
    return (
        <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden flex flex-col h-full">
            <div className="p-4 flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="mb-4 font-bold text-lg text-gray-100">{spk.order_number}</h3>
                    </div>
                    <SpkStatusBadge status={spk.status} />
                </div>
                
                <div className="space-y-4">
                    {spk.order_items.map((orderItem, index) => (
                        <div key={index}>
                            <div className="flex justify-between items-start">
                                <h4 className="text-md text-gray-100">{orderItem.item.alias}</h4>
                            </div>
                            <div className="mb-4 grid grid-cols-2 gap-2">
                                <div>
                                    <p className="text-gray-500 text-xs">Jumlah</p>
                                    <p className="text-gray-100">{orderItem.target} unit</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-xs">Operator</p>
                                    <p className="text-gray-100">{spk.operator.name}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="pb-4 px-4">
                <div className="mb-4 grid grid-cols-2 gap-2">
                    <div>
                        <p className="text-gray-500 text-xs">Batas Waktu</p>
                        <p className="text-gray-100 flex items-center">
                            <FiClock className="mr-1" />
                            {spk.order_date}
                        </p>
                    </div>
                </div>
                <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Progress</span>
                        <span className="text-gray-100">0%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                            className="bg-[#00a0e9] h-2 rounded-full"
                            style={{ width: `0%` }}
                        ></div>
                    </div>
                </div>
            </div>
            <div className="p-4 mt-auto bg-gray-800 border-t border-gray-700">
                <Link
                    href={`/factory/production/spk/${spk.id}`}
                    className="text-[#00a0e9] hover:text-[#0088cc] flex items-center justify-end"
                >
                    Detail SPK <FiArrowRight className="ml-1" />
                </Link>
            </div>
        </div>
    );
}