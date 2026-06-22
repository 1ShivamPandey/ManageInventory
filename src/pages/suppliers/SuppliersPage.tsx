import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SupplierSchema, SupplierInput } from '@schemas/index';
import { useSuppliers, useCreateSupplier, useUpdateSupplier, useDeleteSupplier } from '@hooks/useSuppliers';
import { Button } from '@components/ui/Button';
import { Input } from '@components/ui/Input';
import { Card } from '@components/ui/Card';
import { ConfirmDialog } from '@components/common/ConfirmDialog';
import { Paginator } from '@components/common/Paginator';
import { EmptyState } from '@components/common/EmptyState';
import { Loader } from '@components/ui/Loader';
import { Plus, Edit2, Trash2, Search, Mail, Phone, MapPin } from 'lucide-react';
import { DEFAULT_LIMIT } from '@constants/index';

export default function SuppliersPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data: suppliersData, isLoading } = useSuppliers({ page, limit: DEFAULT_LIMIT, search: searchQuery });
  const { mutate: createSupplier, isPending: isCreating } = useCreateSupplier();
  const { mutate: updateSupplier, isPending: isUpdating } = useUpdateSupplier();
  const { mutate: deleteSupplier, isPending: isDeleting } = useDeleteSupplier();

  const suppliers = suppliersData?.data || [];
  const pagination = suppliersData?.pagination;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<SupplierInput>({
    resolver: zodResolver(SupplierSchema),
  });

  const onSubmit = (data: SupplierInput) => {
    if (editingId) {
      updateSupplier(
        { id: editingId, data },
        {
          onSuccess: () => {
            setEditingId(null);
            setShowForm(false);
            reset();
          },
        }
      );
    } else {
      createSupplier(data, {
        onSuccess: () => {
          setShowForm(false);
          reset();
        },
      });
    }
  };

  const handleEdit = (id: string) => {
    const supplier = suppliers.find(s => s._id === id);
    if (supplier) {
      setEditingId(id);
      setValue('name', supplier.name);
      setValue('email', supplier.email);
      setValue('phone', supplier.phone);
      setValue('address', supplier.address);
      setValue('gstNumber', supplier.gstNumber || '');
      setShowForm(true);
    }
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      deleteSupplier(deleteId, {
        onSuccess: () => setDeleteId(null),
      });
    }
  };

  if (isLoading) return <Loader fullScreen message="Loading suppliers..." />;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Suppliers</h1>
          <p className="text-secondary-600 mt-2">Manage your suppliers and vendors</p>
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={() => {
            setEditingId(null);
            setShowForm(true);
            reset();
          }}
          className="flex items-center gap-2"
        >
          <Plus size={20} /> Add Supplier
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="flex items-center gap-2">
          <Search className="text-secondary-400" size={20} />
          <input
            type="text"
            placeholder="Search suppliers..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            className="input-field flex-1"
          />
        </div>
      </Card>

      {/* Form */}
      {showForm && (
        <Card title={editingId ? 'Edit Supplier' : 'Add New Supplier'}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Supplier Name"
              placeholder="e.g., Acme Corp"
              error={errors.name?.message}
              {...register('name')}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Email"
                type="email"
                placeholder="supplier@example.com"
                error={errors.email?.message}
                {...register('email')}
              />
              <Input
                label="Phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                error={errors.phone?.message}
                {...register('phone')}
              />
            </div>

            <Input
              label="Address"
              placeholder="123 Business Street, City"
              error={errors.address?.message}
              {...register('address')}
            />

            <Input
              label="GST Number (Optional)"
              placeholder="GST/Tax ID"
              error={errors.gstNumber?.message}
              {...register('gstNumber')}
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={isCreating || isUpdating}
                disabled={isCreating || isUpdating}
              >
                {editingId ? 'Update Supplier' : 'Add Supplier'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  reset();
                }}
                disabled={isCreating || isUpdating}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Suppliers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {suppliers.length === 0 ? (
          <div className="col-span-full">
            <EmptyState
              title="No suppliers found"
              description="Start by adding your first supplier"
              action={{
                label: 'Add Supplier',
                onClick: () => {
                  setShowForm(true);
                  reset();
                },
              }}
            />
          </div>
        ) : (
          suppliers.map((supplier) => (
            <Card key={supplier._id}>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold text-secondary-900">{supplier.name}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(supplier._id)}
                      className="p-2 rounded-lg hover:bg-secondary-100 transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={18} className="text-primary-500" />
                    </button>
                    <button
                      onClick={() => handleDelete(supplier._id)}
                      className="p-2 rounded-lg hover:bg-red-100 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} className="text-red-500" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-3 text-secondary-600">
                    <Mail size={18} className="text-primary-500" />
                    <a href={`mailto:${supplier.email}`} className="hover:text-primary-500">
                      {supplier.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-secondary-600">
                    <Phone size={18} className="text-primary-500" />
                    <a href={`tel:${supplier.phone}`} className="hover:text-primary-500">
                      {supplier.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3 text-secondary-600">
                    <MapPin size={18} className="text-primary-500 mt-0.5" />
                    <span>{supplier.address}</span>
                  </div>
                  {supplier.gstNumber && (
                    <div className="text-xs text-secondary-500 pt-2 border-t border-secondary-200">
                      GST: {supplier.gstNumber}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {pagination && pagination.pages > 1 && (
        <div className="flex justify-center">
          <Paginator
            currentPage={pagination.page}
            totalPages={pagination.pages}
            onPageChange={setPage}
            isLoading={isLoading}
          />
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteId}
        title="Delete Supplier"
        message="Are you sure you want to delete this supplier? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
