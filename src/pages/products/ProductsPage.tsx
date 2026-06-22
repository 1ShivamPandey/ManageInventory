import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ProductSchema, ProductInput } from '@schemas/index';
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from '@hooks/useProducts';
import { useCategories } from '@hooks/useCategories';
import { useSuppliers } from '@hooks/useSuppliers';
import { Button } from '@components/ui/Button';
import { Input } from '@components/ui/Input';
import { Select } from '@components/ui/Select';
import { Textarea } from '@components/ui/Textarea';
import { Card } from '@components/ui/Card';
import { ConfirmDialog } from '@components/common/ConfirmDialog';
import { Paginator } from '@components/common/Paginator';
import { EmptyState } from '@components/common/EmptyState';
import { Loader } from '@components/ui/Loader';
import { Badge } from '@components/ui/Badge';
import { formatCurrency, isLowStock } from '@utils/formatters';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { DEFAULT_LIMIT } from '@constants/index';
import { Product } from '@/types';

// Helper: safely get id from a possibly-populated field
const getFieldId = (field: string | { _id: string; [key: string]: any } | null | undefined): string => {
  if (!field) return '';
  if (typeof field === 'object') return field._id;
  return field;
};

// Helper: safely get display name from a possibly-populated field
const getFieldName = (field: string | { _id: string; name: string; [key: string]: any } | null | undefined): string => {
  if (!field) return '-';
  if (typeof field === 'object') return field.name;
  return field;
};

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data: productsData, isLoading } = useProducts({ page, limit: DEFAULT_LIMIT, search: searchQuery });
  const { data: categoriesData } = useCategories({ limit: 1000, status: 'active' });
  const { data: suppliersData } = useSuppliers({ limit: 1000 });
  const { mutate: createProduct, isPending: isCreating } = useCreateProduct();
  const { mutate: updateProduct, isPending: isUpdating } = useUpdateProduct();
  const { mutate: deleteProduct, isPending: isDeleting } = useDeleteProduct();

  const products = productsData?.data || [];
  const pagination = productsData?.pagination;
  const categories = categoriesData?.data || [];
  const suppliers = suppliersData?.data || [];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ProductInput>({
    resolver: zodResolver(ProductSchema),
  });

  const onSubmit = (data: ProductInput) => {
    if (editingId) {
      updateProduct(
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
      createProduct(data, {
        onSuccess: () => {
          setShowForm(false);
          reset();
        },
      });
    }
  };

  const handleEdit = (id: string) => {
    const product = products.find((p: Product) => p._id === id);
    if (product) {
      setEditingId(id);
      setValue('name', product.name);
      setValue('sku', product.sku);
      setValue('barcode', product.barcode);
      setValue('description', product.description || '');
      setValue('category', getFieldId(product.category));
      setValue('purchasePrice', product.purchasePrice);
      setValue('sellingPrice', product.sellingPrice);
      setValue('quantity', product.quantity);
      setValue('reorderLevel', product.reorderLevel);
      setValue('supplier', getFieldId(product.supplier));
      setShowForm(true);
    }
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      deleteProduct(deleteId, {
        onSuccess: () => setDeleteId(null),
      });
    }
  };

  const categoryOptions = categories.map((c: any) => ({ value: c._id, label: c.name }));
  const supplierOptions = suppliers.map((s: any) => ({ value: s._id, label: s.name }));

  if (isLoading) return <Loader fullScreen message="Loading products..." />;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Products</h1>
          <p className="text-secondary-600 mt-2">Manage your inventory products</p>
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
          <Plus size={20} /> Add Product
        </Button>
      </div>

      {/* Search & Filters */}
      <Card>
        <div className="flex items-center gap-2">
          <Search className="text-secondary-400" size={20} />
          <input
            type="text"
            placeholder="Search products..."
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
        <Card title={editingId ? 'Edit Product' : 'Add New Product'}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Product Name"
                placeholder="e.g., Laptop Pro"
                error={errors.name?.message}
                {...register('name')}
              />
              <Input
                label="SKU"
                placeholder="e.g., SKU-001"
                error={errors.sku?.message}
                {...register('sku')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Barcode"
                placeholder="e.g., 1234567890"
                error={errors.barcode?.message}
                {...register('barcode')}
              />
              <Select
                label="Category"
                options={categoryOptions}
                error={errors.category?.message}
                {...register('category')}
              />
            </div>

            <Textarea
              label="Description"
              placeholder="Product description..."
              rows={3}
              error={errors.description}
              {...register('description')}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Purchase Price"
                type="number"
                step="0.01"
                placeholder="0.00"
                error={errors.purchasePrice?.message}
                {...register('purchasePrice', { valueAsNumber: true })}
              />
              <Input
                label="Selling Price"
                type="number"
                step="0.01"
                placeholder="0.00"
                error={errors.sellingPrice?.message}
                {...register('sellingPrice', { valueAsNumber: true })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Quantity"
                type="number"
                placeholder="0"
                error={errors.quantity?.message}
                {...register('quantity', { valueAsNumber: true })}
              />
              <Input
                label="Reorder Level"
                type="number"
                placeholder="10"
                error={errors.reorderLevel?.message}
                {...register('reorderLevel', { valueAsNumber: true })}
              />
              <Select
                label="Supplier"
                options={supplierOptions}
                error={errors.supplier?.message}
                {...register('supplier')}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={isCreating || isUpdating}
                disabled={isCreating || isUpdating}
              >
                {editingId ? 'Update Product' : 'Add Product'}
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

      {/* Products Table */}
      <Card>
        {products.length === 0 ? (
          <EmptyState
            title="No products found"
            description="Start by adding your first product to the inventory"
            action={{
              label: 'Add Product',
              onClick: () => {
                setShowForm(true);
                reset();
              },
            }}
          />
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Prices</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product: Product) => (
                  <tr key={product._id}>
                    <td className="font-medium">{product.name}</td>
                    <td>{product.sku}</td>
                    <td>{getFieldName(product.category)}</td>
                    <td>
                      <span className={isLowStock(product.quantity, product.reorderLevel) ? 'text-red-600 font-semibold' : ''}>
                        {product.quantity}
                      </span>
                    </td>
                    <td>
                      <div className="text-sm">
                        <p>Buy: {formatCurrency(product.purchasePrice)}</p>
                        <p>Sell: {formatCurrency(product.sellingPrice)}</p>
                      </div>
                    </td>
                    <td>
                      <Badge variant={product.status === 'active' ? 'success' : 'warning'}>
                        {product.status}
                      </Badge>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(product._id)}
                          className="p-2 rounded-lg hover:bg-secondary-100 transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} className="text-primary-500" />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 rounded-lg hover:bg-red-100 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} className="text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pagination && pagination.pages > 1 && (
          <div className="mt-6 pt-6 border-t border-secondary-200">
            <Paginator
              currentPage={pagination.page}
              totalPages={pagination.pages}
              onPageChange={setPage}
              isLoading={isLoading}
            />
          </div>
        )}
      </Card>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteId}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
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
