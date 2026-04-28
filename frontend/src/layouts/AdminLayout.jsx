import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  HomeIcon, 
  ShoppingBagIcon, 
  QrCodeIcon, 
  TagIcon,
  IdentificationIcon,
  ArrowLeftOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import useAuthStore from '../store/authStore';

export default function AdminLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: HomeIcon, end: true },
    { name: 'Orders Manage', path: '/admin/orders', icon: ShoppingBagIcon },
    { name: 'Inventory', path: '/admin/inventory', icon: QrCodeIcon },
    { name: 'Categories', path: '/admin/categories', icon: TagIcon },
    { name: 'KYC', path: '/admin/kyc', icon: IdentificationIcon },
  ];

  const SidebarContent = ({ onNavigate }) => (
    <div className="h-full flex flex-col min-h-0 bg-white border-r border-gray-200">
      <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
        <div className="flex items-center gap-3 flex-shrink-0 px-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-pink-500 text-sm font-extrabold text-white shadow-sm">
            JM
          </div>
          <span className="text-xl font-bold premium-gradient bg-clip-text text-transparent leading-none whitespace-nowrap">
            Admin Panel
          </span>
        </div>
        <nav className="mt-8 flex-1 px-2 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `${isActive ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'} 
                group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors`
              }
            >
              <item.icon className="mr-3 flex-shrink-0 h-6 w-6" aria-hidden="true" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="flex-shrink-0 border-t border-gray-200 bg-gradient-to-b from-white to-gray-50 p-4">
        <div className="w-full rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-bold ring-2 ring-primary-50">
              {user?.name?.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">{user?.name}</p>
              <p className="text-xs font-medium text-gray-500">Administrator</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition-all hover:border-red-200 hover:bg-red-100"
          >
            <ArrowLeftOnRectangleIcon className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex gap-6">
      {/* Mobile sidebar */}
      <div className={`md:hidden ${sidebarOpen ? '' : 'pointer-events-none'}`}>
        <div
          className={`fixed inset-0 z-40 transition-opacity ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        </div>

        <div
          className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] transform transition-transform duration-200 ease-out ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation"
        >
          <div className="absolute right-3 top-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100"
              aria-label="Close sidebar"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <SidebarContent onNavigate={() => setSidebarOpen(false)} />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:block md:w-72 md:flex-shrink-0">
        <div className="sticky top-6 h-[calc(100vh-3rem)] overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
          <SidebarContent />
        </div>
      </div>

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        
        {/* Mobile top bar */}
        <div className="md:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200">
          <div className="flex h-14 items-center justify-between px-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100"
              aria-label="Open sidebar"
            >
              <Bars3Icon className="h-6 w-6" />
            </button>

            <div className="font-extrabold premium-gradient bg-clip-text text-transparent tracking-tight">
              Admin
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100"
              aria-label="Sign out"
            >
              <ArrowLeftOnRectangleIcon className="h-6 w-6" />
            </button>
          </div>
        </div>

        <main className="flex-1">
          <div className="py-6 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
