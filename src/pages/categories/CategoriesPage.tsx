import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CategorySchema, CategoryInput } from '@schemas/index';
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '@hooks/useCategories';
import { Button } from '@components/ui/Button';
import { Input } from '@components/ui/Input';
import { Textarea } from '@components/ui/Textarea';
import { Select } from '@components/ui/Select';
import { Card } from '@components/ui/Card';
import { ConfirmDialog } from '@components/common/ConfirmDialog';
import { Paginator } from '@components/common/Paginator';
import { EmptyState } from '@components/common/EmptyState';
import { Loader } from '@components/ui/Loader';
import { Badge } from '@components/ui/Badge';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { DEFAULT_LIMIT } from '@constants/index';

export default function CategoriesPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data: categoriesData, isLoading } = useCategories({ page, limit: DEFAULT_LIMIT, search: searchQuery });
  const { mutate: createCategory, isPending: isCreating } = useCreateCategory();
  const { mutate: updateCategory, isPending: isUpdating } = useUpdateCategory();
  const { mutate: deleteCategory, isPending: isDeleting } = useDeleteCategory();

  const categories = categoriesData?.data || [];
  const pagination = categoriesData?.pagination;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CategoryInput>({
    resolver: zodResolver(CategorySchema),
  });

  const onSubmit = (data: CategoryInput) => {
    if (editingId) {
      updateCategory(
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
      createCategory(data, {
        onSuccess: () => {
          setShowForm(false);
          reset();
        },
      });
    }
  };

  const handleEdit = (id: string) => {
    const category = categories.find(c => c._id === id);
    if (category) {
      setEditingId(id);
      setValue('name', category.name);
      setValue('description', category.description || '');
      setValue('status', category.status);
      setShowForm(true);
    }
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      deleteCategory(deleteId, {
        onSuccess: () => setDeleteId(null),
      });
    }
  };

  if (isLoading) return <Loader fullScreen message="Loading categories..." />;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Categories</h1>
          <p className="text-secondary-600 mt-2">Organize products into categories</p>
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
          <Plus size={20} /> Add Category
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="flex items-center gap-2">
          <Search className="text-secondary-400" size={20} />
          <input
            type="text"
            placeholder="Search categories..."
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
        <Card title={editingId ? 'Edit Category' : 'Add New Category'}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Category Name"
              placeholder="e.g., Electronics"
              error={errors.name?.message}
              {...register('name')}
            />

            <Textarea
              label="Description"
              placeholder="Category description..."
              rows={3}
              error={errors.description}
              {...register('description')}
            />

            <Select
              label="Status"
              options={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
              ]}
              error={errors.status?.message}
              {...register('status')}
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={isCreating || isUpdating}
                disabled={isCreating || isUpdating}
              >
                {editingId ? 'Update Category' : 'Add Category'}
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

      {/* Categories Table */}
      <Card>
        {categories.length === 0 ? (
          <EmptyState
            title="No categories found"
            description="Start by creating your first category"
            action={{
              label: 'Add Category',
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
                  <th>Description</th>
                  <th>Status</th>
                  <th>Created By</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category._id}>
                    <td className="font-medium">{category.name}</td>
                    <td>{category.description || '-'}</td>
                    <td>
                      <Badge variant={category.status === 'active' ? 'success' : 'warning'}>
                        {category.status}
                      </Badge>
                    </td>
                    <td>{category.createdBy}</td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(category._id)}
                          className="p-2 rounded-lg hover:bg-secondary-100 transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} className="text-primary-500" />
                        </button>
                        <button
                          onClick={() => handleDelete(category._id)}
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
        title="Delete Category"
        message="Are you sure you want to delete this category? This action cannot be undone."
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
