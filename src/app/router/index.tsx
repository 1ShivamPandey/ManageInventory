import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from '@layouts/DashboardLayout';
import { NotFoundLayout } from '@layouts/NotFoundLayout';
import { useAuthStore } from '@store/auth.store';
import { useEffect } from 'react';
import { ProtectedRoute, PublicRoute } from './ProtectedRoute';

// Pages - will be imported as needed
import LoginPage from '@pages/auth/LoginPage';
import RegisterPage from '@pages/auth/RegisterPage';
import DashboardPage from '@pages/dashboard/DashboardPage';
import ProductsPage from '@pages/products/ProductsPage';
import CategoriesPage from '@pages/categories/CategoriesPage';
import SuppliersPage from '@pages/suppliers/SuppliersPage';
import InventoryPage from '@pages/inventory/InventoryPage';
import SettingsPage from '@pages/settings/SettingsPage';
import ProfilePage from '@pages/auth/ProfilePage';

export const AppRouter = () => {
  const { isAuthenticated, hydrate } = useAuthStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout><DashboardPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/products" element={<ProtectedRoute><DashboardLayout><ProductsPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/categories" element={<ProtectedRoute><DashboardLayout><CategoriesPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/suppliers" element={<ProtectedRoute><DashboardLayout><SuppliersPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/inventory" element={<ProtectedRoute><DashboardLayout><InventoryPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><DashboardLayout><SettingsPage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><DashboardLayout><ProfilePage /></DashboardLayout></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route
          path="*"
          element={isAuthenticated ? <NotFoundLayout /> : <Navigate to="/login" replace />}
        />
      </Routes>
    </Router>
  );
};
