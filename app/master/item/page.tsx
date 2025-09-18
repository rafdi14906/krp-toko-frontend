'use client';
import { useState, useEffect, useCallback } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiChevronDown } from 'react-icons/fi';
import Button from '@/components/ui/Button';
import DashboardLayout from '@/layouts/DashboardLayout';
import { useAuth } from '@/context/AuthContext';
import { itemService } from '@/lib/api/master/item';
import { Item, StoreItemReq } from '@/types/master/item';
import Meta from '@/components/ui/Table/Meta';
import { confirmDelete, showToast, toastSuccess } from '@/lib/sweetAlert';

export default function MasterItemPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [filteredItems, setFilteredItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [meta, setMeta] = useState<any>(null);
  const { token } = useAuth();

  // Form state
  const [formData, setFormData] = useState<StoreItemReq>({
    sku: '',
    name: '',
    alias: '',
    unit: '',
    type: 'finished_good' as Item['type'],
    safety_stock: 0,
    description: '',
  });

  // Error state
  const [errors, setErrors] = useState({
    sku: '',
    name: '',
    unit: '',
    safety_stock: '',
  });

  const [pagination, setPagination] = useState({
    page: 1,
    length: 10,
  });

  // Fetch items
  const fetchItems = useCallback(
    async (page: number, length: number) => {
      setLoading(true);
      try {
        const param: any = {
          page: page,
          length: length
        };
        const response = await itemService.get(param, token?.access_token || '');
        if (response) {
          setItems(response.data);
          setFilteredItems(response.data);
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
      fetchItems(pagination.page, pagination.length);
    }
  }, [token, fetchItems, pagination.page, pagination.length]);

  // Filter items based on search term
  useEffect(() => {
    if (searchTerm) {
      const filtered = items.filter(
        (item) =>
          item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.alias && item.alias.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredItems(filtered);
    } else {
      setFilteredItems(items);
    }
  }, [searchTerm, items]);

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'safety_stock' ? parseFloat(value) || 0 : value,
    });

    // Clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {
      sku: '',
      name: '',
      unit: '',
      safety_stock: '',
    };

    let isValid = true;

    if (!formData.sku.trim()) {
      newErrors.sku = 'SKU is required';
      isValid = false;
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    if (!formData.unit.trim()) {
      newErrors.unit = 'Unit is required';
      isValid = false;
    }

    if (formData.safety_stock < 0) {
      newErrors.safety_stock = 'Safety stock cannot be negative';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      let message = '';
      if (editingItem) {
        // Update existing item
        const response = await itemService.update(
          editingItem.id,
          {
            ...formData,
            alias: formData.alias || '',
          },
          token?.access_token || ''
        );
        if (response) message = `Item ${formData.name} - ${formData.sku} berhasil diperbarui.`;
      } else {
        // Create new item
        const response = await itemService.store(
          {
            ...formData,
            alias: formData.alias || '',
          },
          token?.access_token || ''
        );
        if (response) message = `Item ${formData.name} - ${formData.sku} berhasil dibuat.`;
      }
      if (message !== '') {
        toastSuccess({
          title: message,
          icon: "success",
        })
        // alert(message);
        // Refresh items list
        fetchItems(pagination.page, pagination.length);
        resetForm();
        setIsModalOpen(false);
      }

    } catch (error) {
      console.error('Error saving item:', error);
      // Handle error (e.g., show notification)
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      sku: '',
      name: '',
      alias: '',
      unit: '',
      type: 'finished_good',
      safety_stock: 0,
      description: '',
    });
    setEditingItem(null);
    setErrors({
      sku: '',
      name: '',
      unit: '',
      safety_stock: '',
    });
  };

  // Edit item
  const handleEdit = (item: Item) => {
    setEditingItem(item);
    setFormData({
      sku: item.sku,
      name: item.name,
      alias: item.alias || '',
      unit: item.unit,
      type: item.type,
      safety_stock: item.safety_stock,
      description: item.description
    });
    setIsModalOpen(true);
  };

  // Delete item
  const handleDelete = async (item: Item) => {
    const question = await confirmDelete('Item', `${item.name} - ${item.sku}`);
    if (question.isConfirmed) {
    // if (confirm(`Apa anda yakin ingin menghapus item ${item.name} - ${item.sku}?`)) {
      try {
        await itemService.delete(item.id, token?.access_token || '');
        fetchItems(pagination.page, pagination.length); // Refresh the list
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  // Close modal and reset form
  const handleCloseModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Master Item</h1>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-4 py-2 rounded-lg flex items-center"
          >
            <FiPlus className="mr-2" /> Add Item
          </Button>
        </div>

        {/* Search */}
        <div className="bg-gray-900 rounded-lg p-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by SKU, name, or alias..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-800 text-white pl-10 pr-4 py-2 rounded-lg w-full"
            />
          </div>
        </div>

        {/* Items Table */}
        <div className="bg-gray-900 rounded-lg shadow overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
              <p className="text-gray-400">Loading items...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-400">
                {searchTerm ? 'No items found matching your search' : 'No items available'}
              </p>
            </div>
          ) : (
            <div className="bg-gray-900 rounded-lg p-6 shadow">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-800 text-left">
                      <th className="px-4 py-3">SKU</th>
                      <th className="px-4 py-3">Name</th>
                      {/* <th className="px-4 py-3">Alias</th> */}
                      <th className="px-4 py-3">Unit</th>
                      {/* <th className="px-4 py-3">Type</th> */}
                      <th className="px-4 py-3">Current Stock</th>
                      <th className="px-4 py-3">Safety Stock</th>
                      <th className="px-4 py-3">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredItems.map((item) => (
                      <tr key={item.id} className="border-b border-gray-800 hover:bg-gray-800">
                        <td className="px-4 py-3">{item.sku}</td>
                        <td className="px-4 py-3">{item.name}</td>
                        {/* <td className="px-4 py-3">{item.alias || '-'}</td> */}
                        <td className="px-4 py-3">{item.unit}</td>
                        {/* <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              item.type === 'finished_good'
                                ? 'bg-green-500/20 text-green-400'
                                : item.type === 'semi_finished'
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : 'bg-blue-500/20 text-blue-400'
                            }`}
                          >
                            {item.type.replace('_', ' ')}
                          </span>
                        </td> */}
                        <td className="px-4 py-3">{item.current_stock}</td>
                        <td className="px-4 py-3">{item.safety_stock}</td>
                        <td className="px-4 py-3">
                          <div className="flex space-x-2">
                            <Button
                              onClick={() => handleEdit(item)}
                              className="p-2 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/30"
                            >
                              <FiEdit />
                            </Button>
                            <Button
                              onClick={() => handleDelete(item)}
                              className="p-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30"
                            >
                              <FiTrash2 />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {/* Pagination */}
                {meta && (
                  <Meta
                    pagination={meta}
                    onPageChange={(page, length) =>
                      fetchItems(page, length)}
                  />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Add/Edit Item Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">
                {editingItem ? 'Edit Item' : 'Add New Item'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">SKU *</label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleInputChange}
                    className={`bg-gray-800 text-white px-4 py-3 rounded-lg w-full ${
                      errors.sku ? 'border border-red-500' : ''
                    }`}
                    placeholder="Enter SKU"
                  />
                  {errors.sku && <p className="text-red-500 text-sm mt-1">{errors.sku}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`bg-gray-800 text-white px-4 py-3 rounded-lg w-full ${
                      errors.name ? 'border border-red-500' : ''
                    }`}
                    placeholder="Enter item name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                {/* <div>
                  <label className="block text-sm font-medium mb-2">Alias</label>
                  <input
                    type="text"
                    name="alias"
                    value={formData.alias}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    placeholder="Enter alias (optional)"
                  />
                </div> */}

                <div>
                  <label className="block text-sm font-medium mb-2">Unit *</label>
                  <input
                    type="text"
                    name="unit"
                    value={formData.unit}
                    onChange={handleInputChange}
                    className={`bg-gray-800 text-white px-4 py-3 rounded-lg w-full ${
                      errors.unit ? 'border border-red-500' : ''
                    }`}
                    placeholder="Enter unit (e.g., pcs, kg)"
                  />
                  {errors.unit && <p className="text-red-500 text-sm mt-1">{errors.unit}</p>}
                </div>

                {/* <div>
                  <label className="block text-sm font-medium mb-2">Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                  >
                    <option value="finished_good">Finished Good</option>
                    <option value="semi_finished">Semi Finished</option>
                    <option value="raw_material">Raw Material</option>
                  </select>
                </div> */}

                <div>
                  <label className="block text-sm font-medium mb-2">Safety Stock</label>
                  <input
                    type="number"
                    name="safety_stock"
                    value={formData.safety_stock}
                    onChange={handleInputChange}
                    className={`bg-gray-800 text-white px-4 py-3 rounded-lg w-full ${
                      errors.safety_stock ? 'border border-red-500' : ''
                    }`}
                    min="0"
                    step="0.01"
                  />
                  {errors.safety_stock && (
                    <p className="text-red-500 text-sm mt-1">{errors.safety_stock}</p>
                  )}
                </div>

                <div className="flex justify-end space-x-4 pt-4">
                  <Button
                    type="button"
                    onClick={handleCloseModal}
                    className="bg-[var(--danger)] hover:bg-[var(--danger-hover)] px-4 py-2 rounded-lg"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] px-4 py-2 rounded-lg"
                  >
                    {editingItem ? 'Update' : 'Save'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}