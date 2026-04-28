import React, { useState, useEffect } from 'react';
import api from '../../lib/axios';
import { CameraIcon } from '@heroicons/react/24/outline';

export default function OrdersManage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [uploadingProof, setUploadingProof] = useState(null); // ID of order being updated
  const [proofFile, setProofFile] = useState(null);
  const [proofType, setProofType] = useState('delivery'); // dummy default

  const statusOptions = [
    'pending', 'confirmed', 'processing', 'ready_for_pickup',
    'out_for_delivery', 'delivered', 'cancelled', 'refunded'
  ];

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/admin/orders');
      setOrders(res.data.data);
    } catch (err) {
      console.error('Failed to fetch admin orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      setUpdating(true);
      await api.patch(`/admin/orders/${orderId}/status`, { status: newStatus });

      // Update local state
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update order status');
    } finally {
      setUpdating(false);
    }
  };

  const handleProofUpload = async (e, orderId) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('photo', file);
    formData.append('type', 'photo'); 

    try {
      setUpdating(true);
      await api.post(`/admin/orders/${orderId}/proof`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Proof uploaded successfully');
      fetchOrders();
    } catch (err) {
      console.error('Failed to upload proof:', err);
      alert('Failed to upload proof');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-gray-500">Loading orders...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage Orders</h1>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Delivery Method
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center text-sm text-gray-500">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-600">
                      #{order.order_number}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {order.user?.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ₱ {parseFloat(order.total).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="capitalize font-medium">
                        {order.delivery_type === 'pickup' && 'Pick up'}
                        {order.delivery_type === 'meetup' && 'Meet up'}
                        {order.delivery_type === 'shipping' && 'Shipping'}
                      </div>
                      {order.delivery_type === 'meetup' && order.meetup_location && (
                        <div className="mt-1 text-xs text-gray-500">
                          <div>{order.meetup_location.name}</div>
                          <div>{order.meetup_location.address}, {order.meetup_location.city}</div>
                          {order.meetup_date && order.meetup_time_slot && (
                            <div className="mt-0.5">
                              {new Date(order.meetup_date).toLocaleDateString()} &middot; {order.meetup_time_slot}
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize 
                        ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          ['delivered', 'confirmed', 'processing'].includes(order.status) ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'}`}>
                        {order.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center space-x-2">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        disabled={updating}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                      >
                        {statusOptions.map(opt => (
                          <option key={opt} value={opt}>{opt.replace(/_/g, ' ').toUpperCase()}</option>
                        ))}
                      </select>

                      <div className="relative">
                        <label className={`cursor-pointer p-2 rounded-md hover:bg-gray-100 flex items-center ${order.proof ? 'text-green-600' : 'text-gray-400'}`}>
                          <CameraIcon className="h-5 w-5" />
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => handleProofUpload(e, order.id)}
                            disabled={updating}
                          />
                        </label>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
