'use client';

import { useParams } from 'next/navigation';
import { FiCheckCircle, FiClipboard, FiAlertTriangle } from 'react-icons/fi';
import SpkInfo from './components/SpkInfo';
import ProductionForm from './components/ProductionForm';
import MaterialUsage from './components/MaterialUsage';
import DefectReport from './components/DefectReport';
import { useState } from 'react';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function WipPage() {
    const { spkId } = useParams();
    const [activeTab, setActiveTab] = useState('production');

    if (typeof spkId !== 'string') {
        return <div className="p-6 text-red-400">Error: SPK ID tidak valid</div>;
    }

    return (
        <DashboardLayout>
            <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Work in Progress</h1>
                    <div className="flex items-center space-x-2 bg-gray-700 p-1 rounded-md">
                        <button
                            onClick={() => setActiveTab('production')}
                            className={`px-4 py-2 rounded-md flex items-center space-x-2 ${activeTab === 'production' ? 'bg-[#00a0e9] text-white' : 'text-gray-300'
                                }`}
                        >
                            <FiCheckCircle />
                            <span>Produksi</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('materials')}
                            className={`px-4 py-2 rounded-md flex items-center space-x-2 ${activeTab === 'materials' ? 'bg-[#00a0e9] text-white' : 'text-gray-300'
                                }`}
                        >
                            <FiClipboard />
                            <span>Bahan Baku</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('defects')}
                            className={`px-4 py-2 rounded-md flex items-center space-x-2 ${activeTab === 'defects' ? 'bg-[#00a0e9] text-white' : 'text-gray-300'
                                }`}
                        >
                            <FiAlertTriangle />
                            <span>Cacat Produksi</span>
                        </button>
                    </div>
                </div>

                <SpkInfo spkId={spkId} />

                {activeTab === 'production' && <ProductionForm spkId={spkId} />}
                {activeTab === 'materials' && <MaterialUsage spkId={spkId} />}
                {activeTab === 'defects' && <DefectReport spkId={spkId} />}
            </div>
        </DashboardLayout>
    );
}