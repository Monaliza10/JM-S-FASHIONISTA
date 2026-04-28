import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/axios';

export default function UserOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data.data); // Laravel pagination wraps in 'data'
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    processing: 'bg-purple-100 text-purple-800',
    ready_for_pickup: 'bg-indigo-100 text-indigo-800',
    out_for_delivery: 'bg-orange-100 text-orange-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800',
  };

  if (loading) return <div className="p-12 text-center">Loading orders...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Order History</h1>

      {orders.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No orders</h3>
          <p className="mt-1 text-sm text-gray-500">You haven't placed any orders yet.</p>
          <div className="mt-6">
            <Link to="/products" className="btn-premium inline-flex w-auto px-6">
              Start Shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="border-b border-gray-100 bg-white/50 px-6 py-4 flex items-center justify-between sm:px-8">
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Order Number</dt>
                    <dd className="mt-1 text-sm font-bold text-gray-900">
                      <Link to={`/orders/${order.order_number}`} className="hover:text-primary-600">
                        #{order.order_number}
                      </Link>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Date Placed</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Amount</dt>
                    <dd className="mt-1 text-sm font-bold text-gray-900">₱ {parseFloat(order.total).toLocaleString()}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">Status</dt>
                    <dd className="mt-1">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                        {order.status.replace(/_/g, ' ')}
                      </span>
                    </dd>
                  </div>
                </div>
              </div>

              <div className="px-6 py-6 sm:px-8">
                <ul role="list" className="divide-y divide-gray-100">
                  {order.items.map((item) => (
                    <li key={item.id} className="py-4 flex">
                      <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200">
                         {/* Fallback to ui-avatars if image is missing */}
                         <img
                          src={
                            item.product?.primary_image 
                            ? `/storage/${item.product.primary_image.image_path}` 
                            : `https://ui-avatars.com/api/?name=${item.product_name}&background=fdf4ff&color=a21caf`
                          }
                          alt={item.product_name}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <div className="ml-4 flex-1 flex flex-col justify-center">
                        <div>
                          <h4 className="text-sm font-bold text-gray-900">{item.product_name}</h4>
                          <p className="mt-1 text-sm text-gray-500">Qty: {item.quantity} {item.size ? `| Size: ${item.size}` : ''} {item.color ? `| Color: ${item.color}` : ''}</p>
                        </div>
                      </div>
                      <div className="ml-4 text-sm font-medium text-gray-900 text-right flex flex-col justify-center">
                        ₱ {parseFloat(item.subtotal).toLocaleString()}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="border-t border-gray-100 bg-gray-50/50 px-6 py-4 sm:px-8 flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    Delivery: <span className="font-medium text-gray-900 capitalize">{order.delivery_type}</span>
                  </div>
                  {order.delivery_type === 'pickup' && order.qr_code_path && (
                     <a href={`/storage/${order.qr_code_path}`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary-600 hover:text-primary-500">
                       View Pick-up QR Code &rarr;
                     </a>
                  )}
                  {order.delivery_type === 'meetup' && (
                     <span className="text-sm text-gray-500">Meetup: {order.meetupLocation?.name} on {new Date(order.meetup_date).toLocaleDateString()} at {order.meetup_time_slot}</span>
                  )}
              </div>
              
              {/* Proof of Fulfillment section */}
              {order.proof && (
                <div className="border-t border-gray-100 bg-emerald-50/30 px-6 py-6 sm:px-8">
                  <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                    <svg className="h-5 w-5 mr-2 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Proof of Fulfillment
                  </h4>
                  <div className="max-w-xs rounded-xl overflow-hidden shadow-sm border border-emerald-100 bg-white">
                    <img 
                      src={`/storage/${order.proof.image_path}`} 
                      alt="Proof of fulfillment" 
                      className="w-full h-auto object-cover cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => window.open(`/storage/${order.proof.image_path}`, '_blank')}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
