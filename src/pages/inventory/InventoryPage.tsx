import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { InventoryTransactionSchema, InventoryTransactionInput } from '@schemas/index';
import { useInventoryTransactions, useCreateTransaction } from '@hooks/useInventory';
import { useProducts } from '@hooks/useProducts';
import { Button } from '@components/ui/Button';
import { Input } from '@components/ui/Input';
import { Textarea } from '@components/ui/Textarea';
import { Select } from '@components/ui/Select';
import { Card } from '@components/ui/Card';
import { Paginator } from '@components/common/Paginator';
import { EmptyState } from '@components/common/EmptyState';
import { Loader } from '@components/ui/Loader';
import { Badge } from '@components/ui/Badge';
import { Plus, Search, ArrowUp, ArrowDown, Settings, RotateCw } from 'lucide-react';
import { TRANSACTION_TYPES, DEFAULT_LIMIT } from '@constants/index';
import { formatDate } from '@utils/formatters';

// Safely get product name from a populated or plain-string product field
const getProductName = (product: string | { _id: string; name: string; sku?: string } | null | undefined): string => {
  if (!product) return 'Unknown Product';
  if (typeof product === 'object') return product.name || 'Unknown Product';
  return product;
};

// Safely get creator display name from a populated or plain-string createdBy field
const getCreatorName = (createdBy: string | { _id: string; firstName?: string; lastName?: string } | null | undefined): string => {
  if (!createdBy) return 'System';
  if (typeof createdBy === 'object') {
    const name = `${createdBy.firstName ?? ''} ${createdBy.lastName ?? ''}`.trim();
    return name || 'System';
  }
  return createdBy;
};

const getTransactionIcon = (type: string) => {
  switch (type) {
    case 'STOCK_IN':
      return <ArrowDown className="text-green-500" size={18} />;
    case 'STOCK_OUT':
      return <ArrowUp className="text-red-500" size={18} />;
    case 'ADJUSTMENT':
      return <Settings className="text-blue-500" size={18} />;
    case 'RETURN':
      return <RotateCw className="text-orange-500" size={18} />;
    default:
      return null;
  }
};

const getTransactionColor = (type: string): 'success' | 'warning' | 'danger' | 'info' | 'secondary' => {
  switch (type) {
    case 'STOCK_IN':
      return 'success';
    case 'STOCK_OUT':
      return 'danger';
    case 'ADJUSTMENT':
      return 'info';
    case 'RETURN':
      return 'warning';
    default:
      return 'secondary';
  }
};

export default function InventoryPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);

  const { data: transactionsData, isLoading: isLoadingTransactions } = useInventoryTransactions({
    page,
    limit: DEFAULT_LIMIT,
    search: searchQuery,
  });
  const { data: productsData, isLoading: isLoadingProducts } = useProducts({ page: 1, limit: 1000 });
  const { mutate: createTransaction, isPending: isCreating } = useCreateTransaction();

  const transactions = transactionsData?.data || [];
  const pagination = transactionsData?.pagination;
  const products = productsData?.data || [];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InventoryTransactionInput>({
    resolver: zodResolver(InventoryTransactionSchema),
  });

  const onSubmit = (data: InventoryTransactionInput) => {
    createTransaction(data, {
      onSuccess: () => {
        setShowForm(false);
        reset();
      },
    });
  };

  const isLoading = isLoadingTransactions || isLoadingProducts;

  if (isLoading) return <Loader fullScreen message="Loading inventory data..." />;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Inventory Transactions</h1>
          <p className="text-secondary-600 mt-2">Track all stock movements and adjustments</p>
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={() => {
            setShowForm(true);
            reset();
          }}
          className="flex items-center gap-2"
        >
          <Plus size={20} /> New Transaction
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="flex items-center gap-2">
          <Search className="text-secondary-400" size={20} />
          <input
            type="text"
            placeholder="Search transactions..."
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
        <Card title="Create New Transaction">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Select
              label="Product"
              options={products.map((p: any) => ({ value: p._id, label: p.name }))}
              error={errors.product?.message}
              {...register('product')}
            />

            <Select
              label="Transaction Type"
              options={[
                { value: 'STOCK_IN', label: 'Stock In (Purchase)' },
                { value: 'STOCK_OUT', label: 'Stock Out (Sale)' },
                { value: 'ADJUSTMENT', label: 'Adjustment' },
                { value: 'RETURN', label: 'Return' },
              ]}
              error={errors.transactionType?.message}
              {...register('transactionType')}
            />

            <Input
              label="Quantity"
              type="number"
              min="1"
              placeholder="0"
              error={errors.quantity?.message}
              {...register('quantity', { valueAsNumber: true })}
            />

            <Textarea
              label="Remarks (Optional)"
              placeholder="Add any notes about this transaction..."
              rows={3}
              error={errors.remarks}
              {...register('remarks')}
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={isCreating}
                disabled={isCreating}
              >
                Create Transaction
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => {
                  setShowForm(false);
                  reset();
                }}
                disabled={isCreating}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Transactions List */}
      <Card>
        {transactions.length === 0 ? (
          <EmptyState
            title="No transactions found"
            description="Start by creating your first inventory transaction"
            action={{
              label: 'New Transaction',
              onClick: () => setShowForm(true),
            }}
          />
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction: any) => (
              <div
                key={transaction._id}
                className="flex items-center gap-4 p-4 rounded-lg border border-secondary-200 hover:border-primary-300 hover:bg-primary-50 transition-colors"
              >
                <div className="flex-shrink-0">
                  {getTransactionIcon(transaction.transactionType)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-secondary-900">
                      {getProductName(transaction.product)}
                    </h3>
                    <Badge variant={getTransactionColor(transaction.transactionType)}>
                      {transaction.transactionType}
                    </Badge>
                  </div>
                  <p className="text-sm text-secondary-600">{transaction.remarks || 'No remarks'}</p>
                  <p className="text-xs text-secondary-500 mt-1">
                    {formatDate(new Date(transaction.createdAt))}
                  </p>
                </div>

                <div className="flex-shrink-0 text-right">
                  <div className="text-lg font-semibold text-secondary-900">
                    {transaction.transactionType === 'STOCK_OUT' ? '-' : '+'}
                    {transaction.quantity}
                  </div>
                  <p className="text-xs text-secondary-500">units</p>
                </div>

                <div className="flex-shrink-0 text-right min-w-[80px]">
                  <p className="text-xs text-secondary-600">By</p>
                  <p className="text-sm font-medium text-secondary-900">
                    {getCreatorName(transaction.createdBy)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {pagination && pagination.pages > 1 && (
          <div className="mt-6 pt-6 border-t border-secondary-200">
            <Paginator
              currentPage={pagination.page}
              totalPages={pagination.pages}
              onPageChange={setPage}
              isLoading={isLoadingTransactions}
            />
          </div>
        )}
      </Card>

      {/* Transaction Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(TRANSACTION_TYPES).map(([key, label]) => {
          const count = transactions.filter((t: any) => t.transactionType === key).length;
          return (
            <Card key={key}>
              <div className="text-center">
                <p className="text-secondary-600 text-sm mb-1">{label}</p>
                <p className="text-2xl font-bold text-secondary-900">{count}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
