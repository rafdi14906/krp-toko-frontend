'use client';

import ManagementInventory from '@/components/inventory/ManagementInventory';
import Loading from '@/components/ui/Loading';
import { useAuth } from '@/context/AuthContext';
import DashboardLayout from '@/layouts/DashboardLayout';
import { inventoryService } from '@/lib/api/inventory';
import { itemService } from '@/lib/api/master/item';
import { ResponseTableHistoryInventory, TableHistoryInventory } from '@/types/inventory/inventory';
import { Item } from '@/types/master/item';
import { act, useCallback, useEffect, useState } from 'react';

export default function InventoryPage() {

  const [loading, setLoading] = useState(false);
  const [loadingName, setLoadingName] = useState('Inventory');
  const [inventories, setInventories] = useState<Item[]>([]);
  const [histories, setHistory] = useState<TableHistoryInventory[]>([]);
  
  const [activeTab, setActiveTab] = useState<'inventory' | 'adjustment' | 'transactions'>('inventory');
  const [pagination, setPagination] = useState({
    page: 1,
    length: 10,
  });
  const [meta, setMeta] = useState<any>(null);
  const { token } = useAuth();

  const handleActiveTab = (tab: 'inventory' | 'adjustment' | 'transactions') => {
    setActiveTab(tab);
  }

  const fetchListInventories = useCallback(
    async (page: number, length: number) => {
    setLoading(true);
    setLoadingName('Daftar Inventory');
      try {
        const param: any = {
          page: page,
          length: length
        };

        const response = await itemService.get(param, token?.access_token || '');
        const items: Item[] = response.data;
        setInventories(items);
        setMeta({
          ...response.meta,
          per_page: length
        });
        setPagination(param);
      } catch (err) {
        console.error(`Error fetching ${loadingName}:`, err);
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  const fetchHistories = useCallback(
    async (page: number, length: number) => {
    setLoading(true);
    setLoadingName('Riwayat Transaksi');
      try {
        const param: any = {
          page: page,
          length: length
        };

        const response = await inventoryService.get(param, token?.access_token || '');
        const data: TableHistoryInventory[] = response.data.map((history: ResponseTableHistoryInventory) => ({
          trxDate: history.transaction_date,
          roNumber: history.receive_order_item.receive_order.order_number,
          itemName: history.item_batch.item.name,
          sku: history.item_batch.item.sku,
          transactionType: history.type,
          quantity: history.quantity,
          unit: history.item_batch.item.unit,
          note: '-'
        }));
        setHistory(data)
        setMeta({
          ...response.meta,
          per_page: length
        });
        setPagination(param);
      } catch (err) {
        console.error(`Error fetching ${loadingName}:`, err);
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  useEffect(() => {
    if (!token) {
      return;
    }
    if (activeTab === 'inventory') {
      fetchListInventories(pagination.page, pagination.length);
    } else if (activeTab === 'transactions') {
      fetchHistories(pagination.page, pagination.length);
    }
  }, [activeTab, pagination.page, pagination.length, token])

  if (loading === true) {
    return (
      <DashboardLayout>
        <Loading dataName={loadingName} />
      </DashboardLayout>
    )
  }
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Manajemen Inventory</h1>
        </div>
        <ManagementInventory
          inventories={inventories}
          histories={histories}
          activeTab={activeTab}
          setActiveTab={handleActiveTab}
        />
      </div>
    </DashboardLayout>
  );
}