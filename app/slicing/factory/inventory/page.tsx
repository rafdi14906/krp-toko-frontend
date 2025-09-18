// app/dashboard/inventory/page.tsx
'use client';

import InventoryDashboard from '@/components/slicing/factory/inventory/InventoryDashboard';
import DashboardLayout from '@/layouts/DashboardLayout';

export default function InventoryPage() {
  return (
    <DashboardLayout>
      <div className="bg-gray-800 rounded-lg p-6 h-full">
      <h1 className="text-2xl font-bold mb-6">Manajemen Inventory</h1>
      <InventoryDashboard />
    </div>
    </DashboardLayout>
  );
}