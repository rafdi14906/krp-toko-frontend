// components/dashboard/inventory/TransactionHistory.tsx
'use client';

import { InventoryTransaction } from "@/types/slicing/inventory/inventory";


export default function TransactionHistory({ 
  transactions 
}: { 
  transactions: InventoryTransaction[]; 
}) {
  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'STOCK_IN':
      case 'PRODUCTION_IN':
      case 'DEFECT_RECORD':
        return 'bg-green-800 text-green-200';
      case 'STOCK_OUT':
      case 'PRODUCTION_OUT':
        return 'bg-red-800 text-red-200';
      case 'ADJUSTMENT':
        return 'bg-yellow-800 text-yellow-200';
      default:
        return 'bg-gray-800 text-gray-200';
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
          {transactions.map((transaction) => (
            <tr key={transaction.id} className="border-t border-gray-600 hover:bg-gray-750">
              <td className="py-3 px-4 text-sm text-gray-300">
                {formatDate(transaction.transactionDate)}
              </td>
              <td className="py-3 px-4 font-medium">
                {transaction.itemName}
              </td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded text-xs ${getTransactionTypeColor(transaction.transactionType)}`}>
                  {transaction.transactionType.replace('_', ' ')}
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                {transaction.quantity}
              </td>
              <td className="py-3 px-4 text-sm text-gray-400">
                {transaction.notes}
                {transaction.referenceNumber && (
                  <div className="text-xs mt-1">
                    Ref: {transaction.referenceNumber}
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