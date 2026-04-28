import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm as useHookForm } from 'react-hook-form';
import api from '../lib/axios';
import useCartStore from '../store/cartStore';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getCartTotal, clearCart } = useCartStore();
  
  const [pickups, setPickups] = useState([]);
  const [meetups, setMeetups] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useHookForm({
    defaultValues: {
      delivery_type: 'pickup',
      payment_method: 'cod',
    }
  });

  const deliveryType = watch('delivery_type');
  const paymentMethod = watch('payment_method');
  const selectedMeetupLocationId = watch('meetup_location_id');
  const selectedMeetup = meetups.find(m => String(m.id) === String(selectedMeetupLocationId));

  // Clear irrelevant fields when switching delivery type
  useEffect(() => {
    if (deliveryType === 'pickup') {
      setValue('meetup_location_id', '');
      setValue('meetup_date', '');
      setValue('meetup_time_slot', '');
    }
    if (deliveryType === 'meetup') {
      setValue('pickup_location_id', '');
    }
  }, [deliveryType, setValue]);

  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart');
      return;
    }

    const fetchData = async () => {
      try {
        const [pickupRes, meetupRes, addressRes] = await Promise.all([
          api.get('/delivery/pickups'),
          api.get('/delivery/meetups'),
          api.get('/addresses')
        ]);
        setPickups(pickupRes.data);
        setMeetups(meetupRes.data);
        setAddresses(addressRes.data);
      } catch (err) {
        console.error('Error fetching checkout data:', err);
        setErrorMsg('Failed to load delivery options. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [items, navigate]);

  const onSubmit = async (data) => {
    setSubmitting(true);
    setErrorMsg('');
    
    // Format payload (send only fields needed for selected delivery type)
    const payload = {
      delivery_type: data.delivery_type,
      payment_method: data.payment_method,
      notes: data.notes,
      items: items.map(i => ({
        product_id: i.id,
        quantity: i.quantity,
        size: i.size,
        color: i.color
      }))
    };

    if (data.payment_method === 'gcash') {
      payload.gcash_number = data.gcash_number;
      payload.gcash_name = data.gcash_name;
    } else if (data.payment_method === 'maya') {
      payload.maya_number = data.maya_number;
      payload.maya_name = data.maya_name;
    } else if (data.payment_method === 'credit_card') {
      payload.card_number = data.card_number;
      payload.cardholder_name = data.cardholder_name;
      payload.expiry_date = data.expiry_date;
      payload.cvv = data.cvv;
    }

    if (data.delivery_type === 'pickup') {
      payload.pickup_location_id = data.pickup_location_id;
    } else if (data.delivery_type === 'meetup') {
      payload.meetup_location_id = data.meetup_location_id;
      payload.meetup_date = data.meetup_date;
      payload.meetup_time_slot = data.meetup_time_slot;
    }

    try {
      const res = await api.post('/orders', payload);
      clearCart();
      // Navigate to order success or orders list. For now, to orders.
      navigate('/orders');
    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.message || 'Failed to place order.');
    } finally {
      setSubmitting(false);
    }
  };

  const subtotal = getCartTotal();
  const shippingFee = 0;
  const total = subtotal + shippingFee;

  if (loading) return <div className="p-12 text-center text-lg">Loading checkout...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Checkout</h1>
      
      {errorMsg && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 border border-red-200">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
        {/* Left Column: Form Fields */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Delivery Configuration */}
          <div className="glass rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">Delivery Method</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {['pickup', 'meetup'].map((method) => (
                <label key={method} className={`border rounded-xl p-4 cursor-pointer transition-all duration-300 ${deliveryType === method ? 'border-primary-500 bg-primary-50 ring-1 ring-primary-500 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" value={method} {...register('delivery_type')} className="sr-only" />
                  <span className="block text-center font-semibold text-gray-900 capitalize">
                    {method === 'pickup' ? 'Pick up' : 'Meet up'}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-6 animation-fade-in">
              {deliveryType === 'pickup' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Pickup Location</label>
                  <select {...register('pickup_location_id', { required: 'Please select a pickup location' })} className="input-premium">
                    <option value="">-- Choose a store --</option>
                    {pickups.map(loc => (
                      <option key={loc.id} value={loc.id}>
                        {loc.branch_name} — {loc.address} ({loc.operating_hours})
                      </option>
                    ))}
                  </select>
                  {errors.pickup_location_id && <p className="mt-1 text-sm text-red-500">{errors.pickup_location_id.message}</p>}
                  <p className="mt-3 text-xs text-gray-500">* You will receive a QR code upon order confirmation which you must present at the store.</p>
                </div>
              )}

              {deliveryType === 'meetup' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Meetup Location</label>
                    <select {...register('meetup_location_id', { required: 'Please select a meetup location' })} className="input-premium">
                      <option value="">-- Choose a location --</option>
                      {meetups.map(loc => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name} — {loc.address}, {loc.city}
                        </option>
                      ))}
                    </select>
                    {errors.meetup_location_id && <p className="mt-1 text-sm text-red-500">{errors.meetup_location_id.message}</p>}
                  </div>

                  {selectedMeetup && (
                    <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700">
                      <div className="font-semibold text-gray-900">{selectedMeetup.name}</div>
                      <div className="text-gray-600">{selectedMeetup.address}, {selectedMeetup.city}</div>
                      {Array.isArray(selectedMeetup.available_time_slots) && selectedMeetup.available_time_slots.length > 0 && (
                        <div className="mt-2 text-xs text-gray-500">
                          Available time slots: {selectedMeetup.available_time_slots.join(', ')}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Meetup Date</label>
                      <input type="date" {...register('meetup_date', { required: 'Please select a date' })} className="input-premium" />
                      {errors.meetup_date && <p className="mt-1 text-sm text-red-500">{errors.meetup_date.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Time Slot</label>
                      <select {...register('meetup_time_slot', { required: 'Please select a time slot' })} className="input-premium">
                        <option value="">-- Choose --</option>
                        {(selectedMeetup?.available_time_slots || []).map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                      {errors.meetup_time_slot && <p className="mt-1 text-sm text-red-500">{errors.meetup_time_slot.message}</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Payment Method */}
          <div className="glass rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">Payment Method</h2>
            <div className="space-y-4">
              {['cod', 'gcash', 'maya', 'credit_card'].map(method => (
                <label key={method} className="flex items-center p-4 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                  <input type="radio" value={method} {...register('payment_method')} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300" />
                  <span className="ml-3 font-medium text-gray-900 uppercase">
                    {method.replace('_', ' ')}
                  </span>
                </label>
              ))}
            </div>

            {paymentMethod === 'gcash' && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 animation-fade-in">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">GCash Number</label>
                  <input
                    type="tel"
                    placeholder="09XXXXXXXXX"
                    {...register('gcash_number', { required: 'GCash number is required' })}
                    className="input-premium"
                  />
                  {errors.gcash_number && <p className="mt-1 text-sm text-red-500">{errors.gcash_number.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">GCash Account Name</label>
                  <input
                    type="text"
                    placeholder="Full name"
                    {...register('gcash_name', { required: 'GCash name is required' })}
                    className="input-premium"
                  />
                  {errors.gcash_name && <p className="mt-1 text-sm text-red-500">{errors.gcash_name.message}</p>}
                </div>
              </div>
            )}

            {paymentMethod === 'maya' && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 animation-fade-in">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Maya Number</label>
                  <input
                    type="tel"
                    placeholder="09XXXXXXXXX"
                    {...register('maya_number', { required: 'Maya number is required' })}
                    className="input-premium"
                  />
                  {errors.maya_number && <p className="mt-1 text-sm text-red-500">{errors.maya_number.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Maya Account Name</label>
                  <input
                    type="text"
                    placeholder="Full name"
                    {...register('maya_name', { required: 'Maya name is required' })}
                    className="input-premium"
                  />
                  {errors.maya_name && <p className="mt-1 text-sm text-red-500">{errors.maya_name.message}</p>}
                </div>
              </div>
            )}

            {paymentMethod === 'credit_card' && (
              <div className="mt-6 space-y-4 animation-fade-in">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="Name on card"
                    {...register('cardholder_name', { required: 'Cardholder name is required' })}
                    className="input-premium"
                  />
                  {errors.cardholder_name && <p className="mt-1 text-sm text-red-500">{errors.cardholder_name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    {...register('card_number', { 
                      required: 'Card number is required',
                      pattern: {
                        value: /^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/,
                        message: 'Please enter a valid 16-digit card number'
                      }
                    })}
                    className="input-premium"
                  />
                  {errors.card_number && <p className="mt-1 text-sm text-red-500">{errors.card_number.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date (MM/YY)</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      maxLength="5"
                      {...register('expiry_date', { 
                        required: 'Expiry date is required',
                        pattern: {
                          value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                          message: 'Use format MM/YY'
                        }
                      })}
                      className="input-premium"
                    />
                    {errors.expiry_date && <p className="mt-1 text-sm text-red-500">{errors.expiry_date.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      maxLength="4"
                      {...register('cvv', { 
                        required: 'CVV is required',
                        pattern: {
                          value: /^\d{3,4}$/,
                          message: 'CVV must be 3-4 digits'
                        }
                      })}
                      className="input-premium"
                    />
                    {errors.cvv && <p className="mt-1 text-sm text-red-500">{errors.cvv.message}</p>}
                  </div>
                </div>
                <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-xs text-blue-700">
                  💳 Your card information is processed securely and never stored on our servers.
                </div>
              </div>
            )}
          </div>

          {/* Additional Notes */}
          <div className="glass rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">Order Notes (Optional)</h2>
            <textarea {...register('notes')} rows={3} className="input-premium" placeholder="Any special instructions for delivery?"></textarea>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-4 mt-8 lg:mt-0">
          <div className="glass rounded-2xl p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-6 border-b pb-4">Order Summary</h2>

            <ul role="list" className="divide-y divide-gray-100 mb-6">
              {items.map((item, idx) => (
                <li key={idx} className="flex py-4 justify-between text-sm">
                  <div className="flex-1 pr-4">
                    <p className="font-medium text-gray-900 line-clamp-1">{item.name}</p>
                    <p className="text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-gray-900 whitespace-nowrap">₱ {(item.price * item.quantity).toLocaleString()}</p>
                </li>
              ))}
            </ul>

            <dl className="space-y-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium text-gray-900">₱ {subtotal.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping/Delivery Fee</dt>
                <dd className="font-medium text-gray-900">₱ {shippingFee.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-4">
                <dt className="text-base font-bold text-gray-900">Total</dt>
                <dd className="text-xl font-black text-gray-900">₱ {total.toLocaleString()}</dd>
              </div>
            </dl>

            <div className="mt-8">
              <button
                type="submit"
                disabled={submitting}
                className="btn-premium py-4 w-full flex items-center justify-center text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Processing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
