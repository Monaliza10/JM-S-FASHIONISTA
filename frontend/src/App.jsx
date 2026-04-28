import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/authStore';

// Layouts & Protected
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import About from './pages/About';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import UserOrders from './pages/UserOrders';
import OrderDetail from './pages/OrderDetail';

import Checkout from './pages/Checkout';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import OrdersManage from './pages/admin/OrdersManage';
import InventoryManage from './pages/admin/InventoryManage';
import CategoriesManage from './pages/admin/CategoriesManage';
import KycManage from './pages/admin/KycManage';
import VerificationPage from './pages/VerificationPage';

function App() {
  const { fetchUser } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          
          {/* Public Routes */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/welcome" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          
          {/* Customer Protected Routes */}
          <Route element={<ProtectedRoute />}>
             <Route path="/checkout" element={<Checkout />} />
             <Route path="/orders" element={<UserOrders />} />
             <Route path="/orders/:orderNumber" element={<OrderDetail />} />
             <Route path="/profile" element={<Profile />} />
             <Route path="/verify-account" element={<VerificationPage />} />
          </Route>

          {/* Admin Protected Routes */}
          <Route element={<ProtectedRoute adminOnly={true} />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/orders" element={<OrdersManage />} />
              <Route path="/admin/inventory" element={<InventoryManage />} />
              <Route path="/admin/categories" element={<CategoriesManage />} />
              <Route path="/admin/kyc" element={<KycManage />} />
            </Route>
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
