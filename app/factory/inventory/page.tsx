'use client';

import ManagementInventory from '@/components/factory/inventory/ManagementInventory';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function InventoryPage() {
  return (
    <DashboardLayout>
      <div className="bg-gray-800 rounded-lg p-6 h-full">
      <h1 className="text-2xl font-bold mb-6">Manajemen Inventory</h1>
      <ManagementInventory />
    </div>
    </DashboardLayout>
  );
}