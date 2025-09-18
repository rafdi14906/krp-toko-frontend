'use client';
import Button from '@/components/ui/Button';
import DashboardLayout from '@/layouts/DashboardLayout';
import { FiChevronDown, FiPlus, FiEdit, FiTrash2, FiSearch, FiFilter, FiDownload, FiUpload, FiEye } from 'react-icons/fi';
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext'
import { contactService } from '@/lib/api/master/contact';
import { ContactTable, Type } from '@/types/master/contact';
import { useRouter } from 'next/navigation';
import Badge from '@/components/ui/Badge';
import { confirmDelete, toastDanger, toastSuccess } from '@/lib/sweetAlert';

export default function ContactMaster() {
  const [contacts, setContacts] = useState<ContactTable[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<ContactTable[]>([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const [meta, setMeta] = useState<any>(null);
  const router = useRouter();

  // State untuk filter dan pencarian
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<Type | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const typeOptions = [
    { value: 'all', label: 'Semua Tipe' },
    { value: 'customer', label: 'Customer' },
    { value: 'vendor', label: 'Vendor' },
    { value: 'employee', label: 'Karyawan' },
    { value: 'other', label: 'Lainnya' }
  ] as const;

  // State untuk dropdown
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);

  const [pagination, setPagination] = useState({
    page: 1,
    length: 10,
  });

  // Fetch data kontak
  const fetchContacts = useCallback(
    async (page: number, length: number) => {
      setLoading(true);
      try {
        const param: any = {
          page: page,
          length: length
        };
        const response = await contactService.get(param, token?.access_token || '');
        if (response) {
          setContacts(response.data);
          setFilteredContacts(response.data);
          setMeta({
            ...response.meta,
            per_page: length,
          });
          setPagination(param);
        }
      } catch (error) {
        console.error('Error fetching items:', error);
      } finally {
        setLoading(false);
      }
    }, [token]
  );

  useEffect(() => {
    if (token) {
      fetchContacts(pagination.page, pagination.length);
    }
  }, [token, fetchContacts, pagination.page, pagination.length]);

  // Filter kontak berdasarkan pencarian dan filter
  useEffect(() => {
    let result = contacts;

    // Filter berdasarkan pencarian
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(contact =>
        contact.name.toLowerCase().includes(term) ||
        contact.company?.toLowerCase().includes(term) ||
        contact.email?.toLowerCase().includes(term) ||
        contact.phone?.toLowerCase().includes(term)
      );
    }

    // Filter berdasarkan tipe
    if (typeFilter !== 'all') {
      // result = result.filter(contact => contact.type === typeFilter);
      result = result.filter(contact =>
        contact.types?.some(type => type.code === typeFilter)
      );
    }

    // Filter berdasarkan status
    if (statusFilter !== 'all') {
      const isActive = statusFilter === 'active';
      result = result.filter(contact => contact.is_active === isActive);
    }

    setFilteredContacts(result);
  }, [searchTerm, typeFilter, statusFilter, contacts]);

  // Handle hapus kontak
  const handleDelete = async (contact: ContactTable) => {
    const question = await confirmDelete('Kontak', contact.company ? `${contact.name} - ${contact.company}` : `${contact.name}`);
    if (question.isConfirmed) {
      try {
        await contactService.delete(contact.id, token?.access_token || '');
        toastSuccess({ title: 'Kontak berhasil dihapus' });
        fetchContacts(pagination.page, pagination.length); // Refresh data
      } catch (err) {
        console.error('Error deleting contact:', err);
        toastDanger({ title: 'Gagal menghapus kontak' });
      }
    }
  };

  // Handle edit kontak
  const handleEdit = (id: number) => {
    router.push(`/master/contact/${id}/edit`);
  };

  // Handle tambah kontak
  const handleAdd = () => {
    router.push('/master/contact/create');
  };

  // Handle view detail kontak
  const handleView = (id: number) => {
    router.push(`/master/contact/${id}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Master Kontak</h1>
          <Button
            onClick={handleAdd}
            className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-4 py-2 rounded-lg flex items-center"
          >
            <FiPlus className="mr-2" /> Tambah Kontak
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
                placeholder="Cari nama, perusahaan, email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-gray-800 text-white pl-10 pr-4 py-3 rounded-lg w-full"
              />
            </div>

            {/* Filter Tipe */}
            <div className="relative">
              <label className="block text-sm font-medium mb-2">Tipe Kontak</label>
              <div
                className="bg-gray-800 text-white px-4 py-3 rounded-lg flex justify-between items-center cursor-pointer"
                onClick={() => setIsTypeDropdownOpen(!isTypeDropdownOpen)}
              >
                <span>
                  {typeFilter === 'all' ? 'Semua Tipe' :
                    typeFilter === 'customer' ? 'Customer' : 'Vendor'}
                </span>
                <FiChevronDown />
              </div>

              {isTypeDropdownOpen && (
                <div className="absolute z-10 w-full bg-gray-800 rounded-lg shadow-lg mt-1">
                  {/* <div
                    className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                    onClick={() => {
                      setTypeFilter('all');
                      setIsTypeDropdownOpen(false);
                    }}
                  >
                    Semua Tipe
                  </div> */}
                  {typeOptions.map((type) => (
                    <div
                      key={type.value}
                      className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                      onClick={() => {
                        setTypeFilter(type.value as Type);
                        setIsTypeDropdownOpen(false);
                      }}
                    >
                      {type.label}
                    </div>
                  ))}
                  {/* <div
                    className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                    onClick={() => {
                      setTypeFilter('customer');
                      setIsTypeDropdownOpen(false);
                    }}
                  >
                    Customer
                  </div>
                  <div
                    className="px-4 py-3 hover:bg-gray-700 cursor-pointer"
                    onClick={() => {
                      setTypeFilter('vendor');
                      setIsTypeDropdownOpen(false);
                    }}
                  >
                    Vendor
                  </div> */}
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
            {/* <Button className="bg-[var(--gray)] hover:bg-[var(--gray-hover)] text-white px-4 py-2 rounded-lg flex items-center">
              <FiDownload className="mr-2" /> Ekspor
            </Button>
            <Button className="bg-[var(--gray)] hover:bg-[var(--gray-hover)] text-white px-4 py-2 rounded-lg flex items-center">
              <FiUpload className="mr-2" /> Impor
            </Button> */}
          </div>
        </div>

        {/* Tabel Kontak */}
        <div className="bg-gray-900 rounded-lg shadow overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
              <p className="text-gray-400">Memuat data kontak...</p>
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className="p-8 text-center">
              <FiSearch className="mx-auto text-4xl text-gray-500 mb-4" />
              <h3 className="text-xl font-medium mb-2">Tidak ada kontak ditemukan</h3>
              <p className="text-gray-400">
                {searchTerm || typeFilter !== 'all' || statusFilter !== 'all'
                  ? 'Coba ubah filter atau kata kunci pencarian'
                  : 'Belum ada data kontak, silahkan tambah kontak baru'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-800 text-left">
                    <th className="px-6 py-4">Nama</th>
                    <th className="px-6 py-4">Perusahaan</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Telepon</th>
                    <th className="px-6 py-4">Tipe</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContacts.map((contact) => (
                    <tr key={contact.id} className="border-b border-gray-800 hover:bg-gray-800">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium">{contact.name}</p>
                          <p className="text-sm text-gray-400">{contact.detail?.address}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">{contact.company || '-'}</td>
                      <td className="px-6 py-4">{contact.email || '-'}</td>
                      <td className="px-6 py-4">{contact.phone || '-'}</td>
                      <td className="px-6 py-4">
                        <div className="flex justify-between items-center gap-1">
                          {contact.types.map((type, index) => {
                            const typeColors: Record<string, string> = {
                              vendor: 'bg-blue-500/20 text-blue-400',
                              customer: 'bg-green-500/20 text-green-400',
                              employee: 'bg-purple-500/20 text-purple-400',
                              other: 'bg-gray-500/20 text-gray-400'
                            };

                            const color = typeColors[type.code] || 'bg-gray-500/20 text-gray-400';

                            return (
                              <Badge
                                key={index}
                                className={color}
                                text={type.name}
                              />
                            );
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          className={contact.is_active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}
                          text={contact.is_active ? 'Aktif' : 'Nonaktif'}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end space-x-2">
                          <Button
                            onClick={() => handleView(contact.id)}
                            className="bg-gray-700 hover:bg-gray-600 p-2"
                            title="Lihat Detail"
                          >
                            <FiEye />
                          </Button>
                          <Button
                            onClick={() => handleEdit(contact.id)}
                            className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 p-2"
                            title="Edit"
                          >
                            <FiEdit />
                          </Button>
                          <Button
                            onClick={() => handleDelete(contact)}
                            className="bg-red-500/20 hover:bg-red-500/30 text-red-400 p-2"
                            title="Hapus"
                          >
                            <FiTrash2 />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {filteredContacts.length > 0 && (
            <div className="bg-gray-800 px-6 py-4 flex justify-between items-center">
              <div className="text-sm text-gray-400">
                Menampilkan {filteredContacts.length} dari {contacts.length} kontak
              </div>
              <div className="flex space-x-2">
                <Button className="bg-gray-700 hover:bg-gray-600 px-3 py-1">
                  Sebelumnya
                </Button>
                <Button className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] px-3 py-1">
                  1
                </Button>
                <Button className="bg-gray-700 hover:bg-gray-600 px-3 py-1">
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