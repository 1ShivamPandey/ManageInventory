import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, BarChart3, Package, Tag, Truck, Scale, Settings, LogOut, User } from 'lucide-react';
import { useAuthStore } from '@store/auth.store';
import { useLogout } from '@hooks/useAuth';
import { USER_ROLES } from '@constants/index';

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { mutate: logoutMutate } = useLogout();

  const menuItems = [
    {
      label: 'Dashboard',
      icon: BarChart3,
      path: '/dashboard',
      roles: [USER_ROLES.ADMIN, USER_ROLES.MANAGER, USER_ROLES.STAFF],
    },
    {
      label: 'Products',
      icon: Package,
      path: '/products',
      roles: [USER_ROLES.ADMIN, USER_ROLES.MANAGER],
    },
    {
      label: 'Categories',
      icon: Tag,
      path: '/categories',
      roles: [USER_ROLES.ADMIN, USER_ROLES.MANAGER],
    },
    {
      label: 'Suppliers',
      icon: Truck,
      path: '/suppliers',
      roles: [USER_ROLES.ADMIN, USER_ROLES.MANAGER],
    },
    {
      label: 'Inventory',
      icon: Scale,
      path: '/inventory',
      roles: [USER_ROLES.ADMIN, USER_ROLES.MANAGER, USER_ROLES.STAFF],
    },
    {
      label: 'Settings',
      icon: Settings,
      path: '/settings',
      roles: [USER_ROLES.ADMIN],
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logoutMutate(undefined, {
      onSuccess: () => {
        navigate('/login');
      },
    });
  };

  const visibleItems = menuItems.filter(item => user && item.roles.includes(user.role));

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-primary-500 text-white"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 transition-transform duration-300 w-64 bg-secondary-900 text-white h-screen flex flex-col overflow-y-auto fixed md:relative z-40`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-secondary-700">
          <div className="text-2xl font-bold text-primary-400">InventoryPro</div>
          <p className="text-sm text-secondary-400 mt-1">Management System</p>
        </div>

        {/* User Info */}
        {user && (
          <div className="p-4 border-b border-secondary-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center">
                {user.firstName.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.firstName} {user.lastName}</p>
                <p className="text-xs text-secondary-400 capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-primary-500 text-white'
                    : 'text-secondary-300 hover:bg-secondary-800'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-secondary-700 space-y-2">
          <Link
            to="/profile"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-secondary-300 hover:bg-secondary-800 transition-colors"
          >
            <User size={20} />
            <span>Profile</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-secondary-300 hover:bg-red-900 transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};
