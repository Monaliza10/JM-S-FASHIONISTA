import React, { useState } from 'react';
import useAuthStore from '../store/authStore';
import { toast } from 'react-toastify';

const VerificationPage = () => {
    const { user, submitVerification, isLoading } = useAuthStore();
    const [formData, setFormData] = useState({
        id_type: '',
        id_number: '',
    });
    const [files, setFiles] = useState({
        id_front: null,
        id_back: null,
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFiles({ ...files, [e.target.name]: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('id_type', formData.id_type);
        data.append('id_number', formData.id_number);
        data.append('id_front', files.id_front);
        if (files.id_back) data.append('id_back', files.id_back);

        try {
            await submitVerification(data);
            toast.success('Verification submitted successfully!');
        } catch (error) {
            toast.error(error.message || 'Failed to submit verification');
        }
    };

    if (user?.verification_status === 'verified') {
        return (
            <div className="max-w-2xl mx-auto mt-10 p-6 bg-green-50 border border-green-200 rounded-lg text-center">
                <h2 className="text-2xl font-bold text-green-700 mb-2">Account Verified</h2>
                <p className="text-green-600">Your account is fully verified. Thank you!</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto mt-10 p-8 bg-white shadow-xl rounded-2xl border border-gray-100">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">Account Verification (KYC)</h2>
            
            {user?.verification_status === 'pending' && (
                <div className="mb-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-700">
                    <p className="font-medium">Verification Pending</p>
                    <p className="text-sm">We are currently reviewing your documents. You will be notified once the process is complete.</p>
                </div>
            )}

            {user?.verification_status === 'rejected' && (
                <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-400 text-red-700">
                    <p className="font-medium">Verification Rejected</p>
                    <p className="text-sm">{user.verification_notes || 'Please re-upload valid documents.'}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">ID Type</label>
                    <select
                        name="id_type"
                        value={formData.id_type}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                    >
                        <option value="">Select ID type</option>
                        <option value="passport">Passport</option>
                        <option value="drivers_license">Driver's License</option>
                        <option value="national_id">National ID / UMID</option>
                        <option value="voters_id">Voter's ID</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">ID Number</label>
                    <input
                        type="text"
                        name="id_number"
                        value={formData.id_number}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                        placeholder="Enter your ID number"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">ID Front Photo</label>
                        <input
                            type="file"
                            name="id_front"
                            onChange={handleFileChange}
                            required
                            accept="image/*"
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">ID Back Photo (Optional)</label>
                        <input
                            type="file"
                            name="id_back"
                            onChange={handleFileChange}
                            accept="image/*"
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition-all"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-indigo-500/25 transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                    {isLoading
                        ? 'Submitting...'
                        : user?.verification_status === 'pending'
                            ? 'Resubmit Verification'
                            : 'Submit for Verification'}
                </button>
                {user?.verification_status === 'pending' && (
                    <p className="text-xs text-gray-500 text-center">
                        You can resubmit if you need to correct or replace your documents.
                    </p>
                )}
            </form>
        </div>
    );
};

export default VerificationPage;
