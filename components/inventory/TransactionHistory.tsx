// components/dashboard/inventory/TransactionHistory.tsx
'use client';

import { TableHistoryInventory } from "@/types/inventory/inventory";


export default function TransactionHistory({ 
  histories 
}: { 
  histories: TableHistoryInventory[]; 
}) {
  const getTransactionTypeColor = (type: 'IN' | 'OUT') => {
    if (type === 'OUT') {
      return 'bg-[var(--danger)] hover:bg-[var(--danger-hover)]';
    } else {
      return 'bg-[var(--success)] hover:bg-[var(--success-hover)]';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-gray-700 rounded-lg">
        <thead>
          <tr className="bg-gray-800 text-gray-300">
            <th className="py-3 px-4 text-left">Tanggal</th>
            <th className="py-3 px-4 text-left">Item</th>
            <th className="py-3 px-4 text-left">Jenis</th>
            <th className="py-3 px-4 text-right">Kuantitas</th>
            <th className="py-3 px-4 text-left">Catatan</th>
          </tr>
        </thead>
        <tbody>
          {histories.map((transaction, idx) => (
            <tr key={idx} className="border-t border-gray-600 hover:bg-gray-750">
              <td className="py-3 px-4 text-sm text-gray-300">
                {transaction.trxDate}
              </td>
              <td className="py-3 px-4 font-medium">
                {transaction.itemName}
              </td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded text-xs ${getTransactionTypeColor(transaction.transactionType)}`}>
                  {transaction.transactionType}
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                {transaction.quantity}
              </td>
              <td className="py-3 px-4 text-sm text-gray-400">
                {transaction.note}
                {transaction.roNumber && (
                  <div className="text-xs mt-1">
                    Ref: {transaction.roNumber}
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}