import { Card } from '@components/ui/Card';
import { Loader } from '@components/ui/Loader';
import { useDashboardStats, useInventoryTrend, useCategoryDistribution, useStockMovement } from '@hooks/useDashboard';
import { formatCurrency, formatNumber } from '@utils/formatters';
import { LucideIcon, TrendingUp, Package, Tag, AlertCircle, Zap } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useRecentTransactions } from '@hooks/useDashboard';

const COLORS = ['#0ea5e9', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export default function DashboardPage() {
  const { data: statsData, isLoading: statsLoading } = useDashboardStats();
  const { data: trendData, isLoading: trendLoading } = useInventoryTrend(30);
  const { data: categoryData, isLoading: categoryLoading } = useCategoryDistribution();
  const { data: stockData, isLoading: stockLoading } = useStockMovement(30);
  const { data: recentData } = useRecentTransactions(5);

  const stats = statsData?.data;

  if (statsLoading || trendLoading || categoryLoading || stockLoading) {
    return <div className="p-6"><Loader fullScreen message="Loading dashboard..." /></div>;
  }

  const StatCard = ({ icon: Icon, title, value, change }: { icon: LucideIcon; title: string; value: string; change?: number }) => (
    <Card className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="p-2.5 bg-primary-100 rounded-lg">
          <Icon className="text-primary-500" size={24} />
        </div>
        {change && (
          <span className={`text-sm font-semibold ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change > 0 ? '+' : '-'} {Math.abs(change)}%
          </span>
        )}
      </div>
      <h3 className="text-secondary-600 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold text-secondary-900">{value}</p>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900">Dashboard</h1>
        <p className="text-secondary-600 mt-2">Welcome back! Here's what's happening with your inventory.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats && (
          <>
            <StatCard
              icon={Package}
              title="Total Products"
              value={formatNumber(stats.totalProducts)}
              change={12}
            />
            <StatCard
              icon={Tag}
              title="Total Categories"
              value={formatNumber(stats.totalCategories)}
              change={5}
            />
            <StatCard
              icon={AlertCircle}
              title="Low Stock"
              value={formatNumber(stats.lowStockProducts)}
              change={-8}
            />
            <StatCard
              icon={Zap}
              title="Stock Value"
              value={formatCurrency(stats.stockValue)}
              change={15}
            />
            <StatCard
              icon={TrendingUp}
              title="Today's Transactions"
              value={formatNumber(stats.todaysTransactions)}
              change={3}
            />
          </>
        )}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inventory Trend */}
        <Card title="Inventory Trend" subtitle="Last 30 days">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData?.data || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#0ea5e9"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Category Distribution */}
        <Card title="Category Distribution">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData?.data || []}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {(categoryData?.data || []).map((_, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Stock Movement */}
        <Card title="Stock Movement" subtitle="In vs Out">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stockData?.data || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="value" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Transactions */}
        <Card title="Recent Transactions">
          <div className="space-y-2">
            {recentData?.data && recentData.data.length > 0 ? (
              recentData.data.map((transaction) => (
                <div
                  key={transaction._id}
                  className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-secondary-900">
                      {typeof transaction.product === 'string' ? transaction.product : transaction.product.name}
                    </p>
                    <p className="text-sm text-secondary-600">{transaction.transactionType}</p>
                  </div>
                  <span className="font-semibold text-secondary-900">
                    {transaction.quantity > 0 ? '+' : ''}{transaction.quantity}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-center py-8 text-secondary-600">No recent transactions</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
