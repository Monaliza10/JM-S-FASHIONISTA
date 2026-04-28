import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../lib/axios';

export default function OrderDetail() {
  const { orderNumber } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        const res = await api.get(`/orders/${orderNumber}`);
        setOrder(res.data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load order.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderNumber]);

  const statusStyles = useMemo(() => {
    const status = order?.status;
    if (!status) return 'bg-gray-100 text-gray-800';
    if (status === 'delivered') return 'bg-emerald-100 text-emerald-800';
    if (status === 'pending') return 'bg-yellow-100 text-yellow-800';
    if (['confirmed', 'processing', 'ready_for_pickup'].includes(status)) return 'bg-blue-100 text-blue-800';
    if (status === 'out_for_delivery') return 'bg-orange-100 text-orange-800';
    if (status === 'cancelled') return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
  }, [order?.status]);

  if (loading) return <div className="p-12 text-center">Loading order...</div>;

  if (errorMsg) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass rounded-2xl p-8">
          <div className="text-sm font-medium text-red-700 bg-red-50 border border-red-100 rounded-xl p-4">
            {errorMsg}
          </div>
          <div className="mt-6">
            <Link to="/orders" className="text-sm font-semibold text-primary-600 hover:text-primary-500">
              &larr; Back to orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <Link to="/orders" className="text-sm font-semibold text-primary-600 hover:text-primary-500">
          &larr; Back to orders
        </Link>
      </div>

      {order.status === 'delivered' && (
        <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-bold text-emerald-900 uppercase tracking-wider">Delivered</div>
              <div className="text-sm text-emerald-800 mt-1">
                This order has been marked as delivered.
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold uppercase">
              Done
            </div>
          </div>
        </div>
      )}

      <div className="glass rounded-2xl overflow-hidden">
        <div className="bg-white/60 border-b border-gray-100 px-6 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">Order #{order.order_number}</h1>
              <div className="text-sm text-gray-500 mt-1">
                Placed on {new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase ${statusStyles}`}>
                {order.status?.replace(/_/g, ' ')}
              </span>
              <div className="text-right">
                <div className="text-xs text-gray-500 uppercase tracking-wider">Total</div>
                <div className="text-lg font-black text-gray-900">₱ {parseFloat(order.total).toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-6">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Items</h2>
          <ul role="list" className="divide-y divide-gray-100">
            {order.items.map((item) => (
              <li key={item.id} className="py-4 flex">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white">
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
                <div className="ml-4 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-gray-900">{item.product_name}</div>
                      <div className="text-sm text-gray-500 mt-1">
                        Qty: {item.quantity}
                        {item.size ? ` · Size: ${item.size}` : ''}
                        {item.color ? ` · Color: ${item.color}` : ''}
                      </div>
                    </div>
                    <div className="text-sm font-bold text-gray-900 whitespace-nowrap">
                      ₱ {parseFloat(item.subtotal).toLocaleString()}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-gray-100 bg-gray-50/60 px-6 py-5">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Delivery</h2>

          <div className="text-sm text-gray-700">
            <div>
              Method: <span className="font-semibold capitalize">{order.delivery_type}</span>
            </div>

            {order.delivery_type === 'pickup' && order.pickupLocation && (
              <div className="mt-2 text-gray-600">
                <div className="font-medium text-gray-900">{order.pickupLocation.branch_name}</div>
                <div>{order.pickupLocation.address}, {order.pickupLocation.city}</div>
                <div className="text-xs mt-1">Hours: {order.pickupLocation.operating_hours}</div>
                {order.qr_code_path && (
                  <div className="mt-2">
                    <a
                      href={`/storage/${order.qr_code_path}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-primary-600 hover:text-primary-500"
                    >
                      View Pick-up QR Code &rarr;
                    </a>
                  </div>
                )}
              </div>
            )}

            {order.delivery_type === 'meetup' && order.meetupLocation && (
              <div className="mt-2 text-gray-600">
                <div className="font-medium text-gray-900">{order.meetupLocation.name}</div>
                <div>{order.meetupLocation.address}, {order.meetupLocation.city}</div>
                {order.meetup_date && order.meetup_time_slot && (
                  <div className="text-xs mt-1">
                    {new Date(order.meetup_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {order.meetup_time_slot}
                  </div>
                )}
              </div>
            )}

            {order.delivery_type === 'shipping' && order.shippingAddress && (
              <div className="mt-2 text-gray-600">
                <div className="font-medium text-gray-900">{order.shippingAddress.label}</div>
                <div>{order.shippingAddress.full_address}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

