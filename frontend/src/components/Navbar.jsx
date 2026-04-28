import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBagIcon, UserCircleIcon, Bars3Icon, XMarkIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import useAuthStore from '../store/authStore';
import useCartStore from '../store/cartStore';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const cartCount = useCartStore((state) => state.getCartCount());
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <nav className="glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-black premium-gradient bg-clip-text text-transparent tracking-tight">
                JM'S Fashionista
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex sm:items-center sm:space-x-8">
            <Link to="/products?category=dresses" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Dresses
            </Link>
            <Link to="/products?category=tops" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Tops
            </Link>
            <Link to="/products?category=pants" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Pants
            </Link>
            <Link to="/products?category=short" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Short
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              About Us
            </Link>
          </div>

          <div className="hidden sm:flex sm:items-center sm:space-x-6">
            <div className="flex items-center space-x-2">
              <div className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'w-48 sm:w-64 opacity-100' : 'w-0 opacity-0 overflow-hidden'}`}>
                <form onSubmit={handleSearch} className="w-full">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-sm border-gray-200 rounded-full py-1.5 px-4 focus:ring-primary-500 focus:border-primary-500 bg-gray-50/50"
                  />
                </form>
              </div>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                aria-label="Toggle search"
              >
                <MagnifyingGlassIcon className="h-6 w-6" />
              </button>
            </div>

            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors">
              <ShoppingBagIcon className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-rose-500 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <button className="flex items-center text-gray-600 hover:text-primary-600 focus:outline-none transition-colors">
                  <UserCircleIcon className="h-7 w-7" />
                </button>
                <div className="absolute right-0 w-48 mt-2 py-2 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right border border-gray-100">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  {user.role?.name === 'admin' ? (
                    <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">Admin Dashboard</Link>
                  ) : (
                    <>
                      <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">My Profile</Link>
                      <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">Order History</Link>
                    </>
                  )}
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">Sign out</button>
                </div>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="text-gray-600 hover:text-primary-600 font-medium pt-2 transition-colors">Login</Link>
                <Link to="/register" className="btn-premium px-6 py-2">Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden">
            <Link to="/cart" className="relative p-2 mr-2 text-gray-600">
              <ShoppingBagIcon className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-rose-500 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="p-2 text-gray-600">
              <MagnifyingGlassIcon className="h-6 w-6" />
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600">
              {isMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar Expansion */}
      {isSearchOpen && (
        <div className="sm:hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg px-4 py-3">
          <form onSubmit={handleSearch}>
             <input
                type="text"
                autoFocus
                placeholder="Search for items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm border-gray-200 rounded-full py-2 px-4 focus:ring-primary-500 focus:border-primary-500 bg-gray-50"
             />
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden border-t border-gray-200 bg-white/95 backdrop-blur-lg">
          <div className="pt-2 pb-3 space-y-1">
            <Link to="/products?category=dresses" className="block px-4 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">Dresses</Link>
            <Link to="/products?category=tops" className="block px-4 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">Tops</Link>
            <Link to="/products?category=pants" className="block px-4 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">Pants</Link>
            <Link to="/products?category=short" className="block px-4 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">Short</Link>
            <Link to="/about" className="block px-4 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">About Us</Link>
            <Link to="/contact" className="block px-4 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">Contact</Link>
          </div>
          {user ? (
             <div className="pt-4 pb-3 border-t border-gray-200">
               <div className="px-4 flex items-center">
                 <div className="ml-3 text-base font-medium text-gray-800">{user.name}</div>
               </div>
               <div className="mt-3 space-y-1">
                 {user.role?.name === 'admin' ? (
                   <Link to="/admin" className="block px-4 py-2 text-base font-medium text-gray-500 hover:text-primary-600 hover:bg-gray-50">Dashboard</Link>
                 ) : (
                   <>
                     <Link to="/profile" className="block px-4 py-2 text-base font-medium text-gray-500 hover:text-primary-600 hover:bg-gray-50">My Profile</Link>
                     <Link to="/orders" className="block px-4 py-2 text-base font-medium text-gray-500 hover:text-primary-600 hover:bg-gray-50">Orders</Link>
                   </>
                 )}
                 <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-base font-medium text-red-600 hover:bg-red-50">Sign out</button>
               </div>
             </div>
          ) : (
            <div className="pt-4 pb-3 border-t border-gray-200 px-4 space-y-2">
               <Link to="/login" className="block w-full text-center py-2 border border-gray-300 rounded-md shadow-sm text-base font-medium text-gray-700 bg-white hover:bg-gray-50">Login</Link>
               <Link to="/register" className="btn-premium block text-center">Sign Up</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
