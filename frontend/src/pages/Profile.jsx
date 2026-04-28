import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useForm as useHookForm } from 'react-hook-form';
import api from '../lib/axios';
import useAuthStore from '../store/authStore';

export default function Profile() {
  const { user, fetchUser } = useAuthStore();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  const [actionMsg, setActionMsg] = useState({ type: '', text: '' });

  const { register: registerProfile, handleSubmit: handleProfileSubmit } = useHookForm({
    values: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || ''
    }
  });

  const { register: registerAddress, handleSubmit: handleAddressSubmit, reset: resetAddress } = useHookForm();

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const res = await api.get('/addresses');
      setAddresses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const onProfileUpdate = async (data) => {
    try {
      setActionMsg({ type: '', text: '' });
      await api.post('/profile', data);
      await fetchUser(); // Update global state
      setActionMsg({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err) {
      setActionMsg({ type: 'error', text: err.response?.data?.message || 'Failed to update profile.' });
    }
  };

  const onAddAddress = async (data) => {
    try {
      setActionMsg({ type: '', text: '' });
      await api.post('/addresses', data);
      await fetchAddresses();
      resetAddress();
      setActionMsg({ type: 'success', text: 'Address added successfully.' });
    } catch (err) {
      setActionMsg({ type: 'error', text: err.response?.data?.message || 'Failed to add address.' });
    }
  };

  const onDeleteAddress = async (id) => {
    if (!window.confirm('Are you sure you want to delete this address?')) return;
    try {
      setActionMsg({ type: '', text: '' });
      await api.delete(`/addresses/${id}`);
      await fetchAddresses();
      setActionMsg({ type: 'success', text: 'Address deleted.' });
    } catch (err) {
      setActionMsg({ type: 'error', text: 'Failed to delete address.' });
    }
  };

  if (loading) return <div className="p-12 text-center">Loading profile...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
        {/* Sidebar */}
        <div className="lg:col-span-3 mb-8 lg:mb-0">
          <nav className="space-y-1 glass rounded-2xl p-4">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeTab === 'profile' ? 'bg-primary-50 text-primary-700' : 'text-gray-900 hover:bg-gray-50'}`}
            >
              Account Details
            </button>
            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full text-left px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeTab === 'addresses' ? 'bg-primary-50 text-primary-700' : 'text-gray-900 hover:bg-gray-50'}`}
            >
              Saved Addresses
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9">
          <div className="glass rounded-2xl p-6 sm:p-8">
            {actionMsg.text && (
              <div className={`p-4 rounded-xl mb-6 text-sm font-medium ${actionMsg.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {actionMsg.text}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="animation-fade-in">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Account Details</h2>
                <form onSubmit={handleProfileSubmit(onProfileUpdate)} className="space-y-6 max-w-2xl">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" {...registerProfile('name', { required: true })} className="input-premium" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" {...registerProfile('email')} disabled className="input-premium opacity-50 cursor-not-allowed" />
                    <p className="mt-1 text-xs text-gray-500">Email addresses cannot be changed currently.</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" {...registerProfile('phone')} className="input-premium" />
                  </div>
                  <div className="pt-4">
                    <button type="submit" className="btn-premium w-auto px-8">Save Changes</button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="animation-fade-in">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Saved Addresses</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {addresses.length === 0 ? (
                    <div className="col-span-full text-center py-8 text-gray-500">No addresses saved yet.</div>
                  ) : (
                    addresses.map(addr => (
                      <div key={addr.id} className="border border-gray-200 rounded-2xl p-6 relative group hover:border-primary-300 transition-colors bg-white">
                        <div className="flex justify-between items-start mb-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                            {addr.label}
                          </span>
                          {addr.is_default && (
                            <span className="text-xs font-semibold text-gray-500">Default</span>
                          )}
                        </div>
                        <p className="text-gray-900 font-medium text-sm mt-3">{addr.recipient_name}</p>
                        <p className="text-gray-500 text-sm mt-1">{addr.phone}</p>
                        <p className="text-gray-600 text-sm mt-3 leading-relaxed">{addr.full_address}</p>
                        <button 
                          onClick={() => onDeleteAddress(addr.id)}
                          className="absolute bottom-4 right-4 text-sm text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          Delete
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <div className="pt-8 border-t border-gray-100 mt-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Verification Status</h3>
                  <div className="mt-1 flex items-center justify-between">
                    <div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        user?.verification_status === 'verified' ? 'bg-green-100 text-green-700' :
                        user?.verification_status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {user?.verification_status || 'Not Verified'}
                      </span>
                    </div>
                    {user?.verification_status !== 'verified' && (
                      <Link to="/verify-account" className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold">
                        {user?.verification_status === 'pending' ? 'View Status' : 'Verify Now'} &rarr;
                      </Link>
                    )}
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-100 mt-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Add New Address</h3>
                  <form onSubmit={handleAddressSubmit(onAddAddress)} className="space-y-6 max-w-2xl">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Label (e.g. Home, Office)</label>
                        <input type="text" {...registerAddress('label', { required: true })} className="input-premium" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Recipient Name</label>
                        <input type="text" {...registerAddress('recipient_name', { required: true })} className="input-premium" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input type="tel" {...registerAddress('phone', { required: true })} className="input-premium" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Address</label>
                      <textarea {...registerAddress('full_address', { required: true })} rows={3} className="input-premium" placeholder="Unit, Building, Street, City, Province, Zip code"></textarea>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" {...registerAddress('is_default')} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                      <label className="ml-2 block text-sm text-gray-900">Set as default shipping address</label>
                    </div>
                    <div>
                      <button type="submit" className="btn-premium w-auto px-8 btn-sm">Save Address</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
