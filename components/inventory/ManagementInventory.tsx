'use client';

import { useState } from 'react';
import { InventoryItem, InventoryTransaction } from '@/types/slicing/inventory/inventory';
import InventoryTable from './InventoryTable';
import StockAdjustmentForm from './StockAdjustmentForm';
import StockInOutForm from './StockInOutForm';
import TransactionHistory from './TransactionHistory';
import { Item } from '@/types/master/item';
import { TableHistoryInventory } from '@/types/inventory/inventory';


interface ManagementInventoryProps {
  inventories: Item[];
  histories: TableHistoryInventory[];
  activeTab: 'inventory' | 'adjustment' | 'transactions';
  setActiveTab: (tabName: 'inventory' | 'adjustment' | 'transactions') => void;
}

export default function ManagementInventory({ inventories, histories, activeTab, setActiveTab }: ManagementInventoryProps) {
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  // const [activeTab, setActiveTab] = useState<'inventory' | 'adjustment' | 'transactions'>('inventory');

  return (
    <div className="bg-gray-900 rounded-lg p-6 shadow">
      <div className="flex border-b border-gray-700 mb-4">
        <button
          className={`px-4 py-2 font-medium cursor-pointer ${
            activeTab === 'inventory'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
          onClick={() => setActiveTab('inventory')}
        >
          Daftar Inventory
        </button>
        <button
          className={`px-4 py-2 font-medium cursor-pointer ${
            activeTab === 'adjustment'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
          onClick={() => setActiveTab('adjustment')}
        >
          Penyesuaian Stok
        </button>
        <button
          className={`px-4 py-2 font-medium cursor-pointer ${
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
          items={inventories} 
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
        <TransactionHistory histories={histories} />
      )}
    </div>
  );
}