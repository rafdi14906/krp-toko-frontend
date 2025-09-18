'use client';
import Button from '@/components/ui/Button';
import DashboardLayout from '@/layouts/DashboardLayout';
import { FiChevronDown, FiPlus, FiEdit, FiTrash2, FiSearch, FiFilter, FiDownload, FiUpload, FiEye } from 'react-icons/fi';
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext'
// import { accountService } from '@/lib/api/master/account';
import { AccountTable, AccountType } from '@/types/master/coa';
import { useRouter } from 'next/navigation';
import Badge from '@/components/ui/Badge';
import { confirmDelete, toastDanger, toastSuccess } from '@/lib/sweetAlert';

export default function AccountMaster() {
  const [accounts, setAccounts] = useState<AccountTable[]>([]);
  const [filteredAccounts, setFilteredAccounts] = useState<AccountTable[]>([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const [meta, setMeta] = useState<any>(null);
  const router = useRouter();

  // State untuk filter dan pencarian
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<AccountType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const typeOptions = [
    { value: 'all', label: 'Semua Tipe' },
    { value: 'asset', label: 'Aset' },
    { value: 'liability', label: 'Kewajiban' },
    { value: 'equity', label: 'Ekuitas' },
    { value: 'revenue', label: 'Pendapatan' },
    { value: 'expense', label: 'Beban' }
  ] as const;

  // State untuk dropdown
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);

  const [pagination, setPagination] = useState({
    page: 1,
    length: 10,
  });

  // Fetch data akun
  const fetchAccounts = useCallback(
    async (page: number, length: number) => {
      setLoading(true);
      try {
        const param: any = {
          page: page,
          length: length
        };
        // const response = await accountService.get(param, token?.access_token || '');
        // if (response) {
        //   setAccounts(response.data);
        //   setFilteredAccounts(response.data);
        //   setMeta({
        //     ...response.meta,
        //     per_page: length,
        //   });
        //   setPagination(param);
        // }
      } catch (error) {
        console.error('Error fetching accounts:', error);
        // Fallback data untuk development
        setAccounts([
          {
            id: 1,
            code: '1001',
            name: 'Kas',
            type: 'asset',
            category: 'Aset Lancar',
            is_active: true,
            balance: 50000000
          },
          {
            id: 2,
            code: '2001',
            name: 'Hutang Usaha',
            type: 'liability',
            category: 'Kewajiban Jangka Pendek',
            is_active: true,
            balance: 25000000
          }
        ]);
        setFilteredAccounts([
          {
            id: 1,
            code: '1001',
            name: 'Kas',
            type: 'asset',
            category: 'Aset Lancar',
            is_active: true,
            balance: 50000000
          },
          {
            id: 2,
            code: '2001',
            name: 'Hutang Usaha',
            type: 'liability',
            category: 'Kewajiban Jangka Pendek',
            is_active: true,
            balance: 25000000
          }
        ]);
      } finally {
        setLoading(false);
      }
    }, [token]
  );

  useEffect(() => {
    if (token) {
      fetchAccounts(pagination.page, pagination.length);
    }
  }, [token, fetchAccounts, pagination.page, pagination.length]);

  // Filter akun berdasarkan pencarian dan filter
  useEffect(() => {
    let result = accounts;

    // Filter berdasarkan pencarian
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(account =>
        account.name.toLowerCase().includes(term) ||
        account.code.toLowerCase().includes(term) ||
        account.category?.toLowerCase().includes(term)
      );
    }

    // Filter berdasarkan tipe
    if (typeFilter !== 'all') {
      result = result.filter(account => account.type === typeFilter);
    }

    // Filter berdasarkan status
    if (statusFilter !== 'all') {
      const isActive = statusFilter === 'active';
      result = result.filter(account => account.is_active === isActive);
    }

    setFilteredAccounts(result);
  }, [searchTerm, typeFilter, statusFilter, accounts]);

  // Handle hapus akun
  const handleDelete = async (account: AccountTable) => {
    const question = await confirmDelete('Akun', `${account.code} - ${account.name}`);
    if (question.isConfirmed) {
      try {
        // await accountService.delete(account.id, token?.access_token || '');
        toastSuccess({ title: 'Akun berhasil dihapus' });
        fetchAccounts(pagination.page, pagination.length); // Refresh data
      } catch (err) {
        console.error('Error deleting account:', err);
        toastDanger({ title: 'Gagal menghapus akun' });
      }
    }
  };

  // Handle edit akun
  const handleEdit = (id: number) => {
    router.push(`/master/account/${id}/edit`);
  };

  // Handle tambah akun
  const handleAdd = () => {
    router.push('/master/account/create');
  };

  // Handle view detail akun
  const handleView = (id: number) => {
    router.push(`/master/account/${id}`);
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Master Akun</h1>
          <Button
            onClick={handleAdd}
            className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-4 py-2 rounded-lg flex items-center"
          >
            <FiPlus className="mr-2" /> Tambah Akun
          </Button>
        </div>

        {/* Filter dan Pencarian */}
        <div className="bg-gray-900 rounded-lg p-6 shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Pencarian */}
            <div className="relative">
              <label className="block text-sm font-medium mb-2">Cari</label>
              <div className="absolute inset-y-0 left-0 top-6 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Cari kode, nama, atau kategori akun..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-gray-800 text-white pl-10 pr-4 py-3 rounded-lg w-full"
              />
            </div>

            {/* Filter Tipe */}
            <div className="relative">
              <label className="block text-sm font-medium mb-2">Tipe Akun</label>
              <div
                className="bg-gray-800 text-white px-4 py-3 rounded-lg flex justify-between items-center cursor-pointer"
                onClick={() => setIsTypeDropdownOpen(!isTypeDropdownOpen)}
              >
                <span>
                  {typeOptions.find(option => option.value === typeFilter)?.label || 'Semua Tipe'}
                </span>
                <FiChevronDown />
              </div>

              {isTypeDropdownOpen && (
                <div className="absolute z-10 w-full bg-gray-800 rounded-lg shadow-lg mt-1">
                  {typeOptions.map((type) => (
                    <div
                      key={type.value}
                      className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                      onClick={() => {
                        setTypeFilter(type.value);
                        setIsTypeDropdownOpen(false);
                      }}
                    >
                      {type.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Filter Status */}
            <div className="relative">
              <label className="block text-sm font-medium mb-2">Status</label>
              <div
                className="bg-gray-800 text-white px-4 py-3 rounded-lg flex justify-between items-center cursor-pointer"
                onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
              >
                <span>
                  {statusFilter === 'all' ? 'Semua Status' :
                    statusFilter === 'active' ? 'Aktif' : 'Nonaktif'}
                </span>
                <FiChevronDown />
              </div>

              {isStatusDropdownOpen && (
                <div className="absolute z-10 w-full bg-gray-800 rounded-lg shadow-lg mt-1">
                  <div
                    className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                    onClick={() => {
                      setStatusFilter('all');
                      setIsStatusDropdownOpen(false);
                    }}
                  >
                    Semua Status
                  </div>
                  <div
                    className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                    onClick={() => {
                      setStatusFilter('active');
                      setIsStatusDropdownOpen(false);
                    }}
                  >
                    Aktif
                  </div>
                  <div
                    className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                    onClick={() => {
                      setStatusFilter('inactive');
                      setIsStatusDropdownOpen(false);
                    }}
                  >
                    Nonaktif
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Tombol Aksi Tambahan */}
          <div className="flex justify-end mt-4 space-x-2">
            <Button className="bg-[var(--gray)] hover:bg-[var(--gray-hover)] text-white px-4 py-2 rounded-lg flex items-center">
              <FiFilter className="mr-2" /> Filter
            </Button>
            <Button className="bg-[var(--gray)] hover:bg-[var(--gray-hover)] text-white px-4 py-2 rounded-lg flex items-center">
              <FiDownload className="mr-2" /> Ekspor
            </Button>
            <Button className="bg-[var(--gray)] hover:bg-[var(--gray-hover)] text-white px-4 py-2 rounded-lg flex items-center">
              <FiUpload className="mr-2" /> Impor
            </Button>
          </div>
        </div>

        {/* Tabel Akun */}
        <div className="bg-gray-900 rounded-lg shadow overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
              <p className="text-gray-400">Memuat data akun...</p>
            </div>
          ) : filteredAccounts.length === 0 ? (
            <div className="p-8 text-center">
              <FiSearch className="mx-auto text-4xl text-gray-500 mb-4" />
              <h3 className="text-xl font-medium mb-2">Tidak ada akun ditemukan</h3>
              <p className="text-gray-400">
                {searchTerm || typeFilter !== 'all' || statusFilter !== 'all'
                  ? 'Coba ubah filter atau kata kunci pencarian'
                  : 'Belum ada data akun, silahkan tambah akun baru'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-800 text-left">
                    <th className="px-6 py-4">Kode</th>
                    <th className="px-6 py-4">Nama Akun</th>
                    <th className="px-6 py-4">Kategori</th>
                    <th className="px-6 py-4">Tipe</th>
                    <th className="px-6 py-4">Saldo</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAccounts.map((account) => {
                    const typeColors: Record<string, string> = {
                      asset: 'bg-blue-500/20 text-blue-400',
                      liability: 'bg-red-500/20 text-red-400',
                      equity: 'bg-green-500/20 text-green-400',
                      revenue: 'bg-purple-500/20 text-purple-400',
                      expense: 'bg-yellow-500/20 text-yellow-400'
                    };

                    const color = typeColors[account.type] || 'bg-gray-500/20 text-gray-400';

                    return (
                      <tr key={account.id} className="border-b border-gray-800 hover:bg-gray-800">
                        <td className="px-6 py-4 font-mono">{account.code}</td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium">{account.name}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">{account.category || '-'}</td>
                        <td className="px-6 py-4">
                          <Badge
                            className={color}
                            text={typeOptions.find(t => t.value === account.type)?.label || account.type}
                          />
                        </td>
                        <td className="px-6 py-4 font-mono">{formatCurrency(account.balance || 0)}</td>
                        <td className="px-6 py-4">
                          <Badge
                            className={account.is_active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}
                            text={account.is_active ? 'Aktif' : 'Nonaktif'}
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end space-x-2">
                            <Button
                              onClick={() => handleView(account.id)}
                              className="bg-gray-700 hover:bg-gray-600 p-2"
                              title="Lihat Detail"
                            >
                              <FiEye />
                            </Button>
                            <Button
                              onClick={() => handleEdit(account.id)}
                              className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 p-2"
                              title="Edit"
                            >
                              <FiEdit />
                            </Button>
                            <Button
                              onClick={() => handleDelete(account)}
                              className="bg-red-500/20 hover:bg-red-500/30 text-red-400 p-2"
                              title="Hapus"
                            >
                              <FiTrash2 />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {filteredAccounts.length > 0 && (
            <div className="bg-gray-800 px-6 py-4 flex justify-between items-center">
              <div className="text-sm text-gray-400">
                Menampilkan {filteredAccounts.length} dari {accounts.length} akun
              </div>
              <div className="flex space-x-2">
                <Button 
                  className="bg-gray-700 hover:bg-gray-600 px-3 py-1"
                  disabled={pagination.page === 1}
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                >
                  Sebelumnya
                </Button>
                <Button className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] px-3 py-1">
                  {pagination.page}
                </Button>
                <Button 
                  className="bg-gray-700 hover:bg-gray-600 px-3 py-1"
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                >
                  Selanjutnya
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}