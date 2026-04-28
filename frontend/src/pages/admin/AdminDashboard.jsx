import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../lib/axios';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    total_orders: 0,
    pending_orders: 0,
    total_revenue: 0,
    pending_kyc: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get('/admin/dashboard');
      setStats(res.data);
      setRecentOrders(res.data.recent_orders || []);
    } catch (err) {
      console.error('Failed to fetch admin stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-gray-500">Loading dashboard...</div>;

  const statCards = [
    { name: 'Total Revenue (Delivered)', stat: `₱ ${Number(stats.total_revenue || 0).toLocaleString()}` },
    { name: 'Total Orders', stat: stats.total_orders || 0 },
    { name: 'Pending Orders', stat: stats.pending_orders || 0 },
    { name: 'Pending KYC', stat: stats.pending_kyc || 0, href: '/admin/kyc' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>
      
      {/* Stats Cards */}
      <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((item) => (
          <div key={item.name} className="px-4 py-5 bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden sm:p-6 hover:shadow-md transition-shadow">
            <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{item.stat}</dd>
            {item.href && (
              <div className="mt-3">
                <Link to={item.href} className="text-sm font-semibold text-primary-600 hover:text-primary-500">
                  View &rarr;
                </Link>
              </div>
            )}
          </div>
        ))}
      </dl>

      {/* Recent Orders Preview */}
      <h2 className="text-lg font-bold text-gray-900 mt-12 mb-4">Recent Orders</h2>
      <div className="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
        <ul role="list" className="divide-y divide-gray-200">
          {recentOrders.length === 0 ? (
            <li className="p-6 text-center text-gray-500">No recent orders found.</li>
          ) : (
            recentOrders.map((order) => (
              <li key={order.id} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">Order #{order.order_number}</p>
                  <p className="text-sm text-gray-500">{order.user?.name} &bull; {order.delivery_type}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-gray-900">₱ {parseFloat(order.total).toLocaleString()}</span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize 
                    ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                    {order.status}
                  </span>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
