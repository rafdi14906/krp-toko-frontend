// components/dashboard/inventory/InventoryDashboard.tsx
'use client';

import { useState } from 'react';
import InventoryTable from './InventoryTable';
import StockAdjustmentForm from './StockAdjustmentForm';
import StockInOutForm from './StockInOutForm';
import TransactionHistory from './TransactionHistory';
import { InventoryItem, InventoryTransaction } from '@/types/slicing/inventory/inventory';

// Dummy data untuk demo
const dummyInventoryItems: InventoryItem[] = [
  { id: '1', name: 'Karet Mentah', sku: 'RM-001', category: 'RAW_MATERIAL', unit: 'kg', currentStock: 500, minStock: 100, lastUpdated: new Date() },
  { id: '2', name: 'Pigmen Biru', sku: 'RM-002', category: 'RAW_MATERIAL', unit: 'kg', currentStock: 200, minStock: 50, lastUpdated: new Date() },
  { id: '3', name: 'Solasi Tipe A', sku: 'FG-001', category: 'FINISHED_GOOD', unit: 'pcs', currentStock: 1000, minStock: 500, lastUpdated: new Date() },
  { id: '4', name: 'Solasi Tipe B', sku: 'FG-002', category: 'FINISHED_GOOD', unit: 'pcs', currentStock: 800, minStock: 500, lastUpdated: new Date() },
  { id: '5', name: 'Solasi Tipe A - Defect', sku: 'DEF-001', category: 'DEFECT', unit: 'pcs', currentStock: 10, minStock: 0, lastUpdated: new Date() },
];

const dummyTransactions: InventoryTransaction[] = [
  { id: 't1', itemId: '1', itemName: 'Karet Mentah', transactionType: 'STOCK_IN', quantity: 100, transactionDate: new Date('2023-10-01'), referenceNumber: 'PO-001', notes: 'Pembelian awal' },
  { id: 't2', itemId: '1', itemName: 'Karet Mentah', transactionType: 'PRODUCTION_OUT', quantity: 50, transactionDate: new Date('2023-10-02'), referenceNumber: 'SPK-001', notes: 'Produksi SPK001' },
  { id: 't3', itemId: '3', itemName: 'Solasi Tipe A', transactionType: 'PRODUCTION_IN', quantity: 200, transactionDate: new Date('2023-10-02'), referenceNumber: 'SPK-001', notes: 'Hasil produksi' },
];

export default function InventoryDashboard() {
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [activeTab, setActiveTab] = useState<'inventory' | 'adjustment' | 'transactions'>('inventory');

  return (
    <div className="bg-gray-750 rounded-lg p-4">
      <div className="flex border-b border-gray-700 mb-4">
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === 'inventory'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
          onClick={() => setActiveTab('inventory')}
        >
          Daftar Inventory
        </button>
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === 'adjustment'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
          onClick={() => setActiveTab('adjustment')}
        >
          Penyesuaian Stok
        </button>
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === 'transactions'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
          onClick={() => setActiveTab('transactions')}
        >
          Riwayat Transaksi
        </button>
      </div>

      {activeTab === 'inventory' && (
        <InventoryTable 
          items={dummyInventoryItems} 
          onSelectItem={setSelectedItem} 
        />
      )}

      {activeTab === 'adjustment' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StockAdjustmentForm 
            item={selectedItem} 
            onCancel={() => setActiveTab('inventory')} 
          />
          <StockInOutForm 
            item={selectedItem} 
            onCancel={() => setActiveTab('inventory')} 
          />
        </div>
      )}

      {activeTab === 'transactions' && (
        <TransactionHistory transactions={dummyTransactions} />
      )}
    </div>
  );
}