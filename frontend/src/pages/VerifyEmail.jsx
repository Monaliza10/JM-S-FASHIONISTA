import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';
import api from '../lib/axios';

export default function VerifyEmail() {
  const { id, hash } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [message, setMessage] = useState('Verifying your email address...');

  useEffect(() => {
    const verify = async () => {
      try {
        const response = await api.get(`/email/verify/${id}/${hash}`);
        setStatus('success');
        setMessage(response.data.message || 'Email verified successfully!');
        
        // Auto redirect to login after a few seconds
        setTimeout(() => {
          navigate('/login');
        }, 5000);
      } catch (error) {
        setStatus('error');
        setMessage(error.response?.data?.message || 'Verification link is invalid or expired.');
      }
    };

    if (id && hash) {
      verify();
    }
  }, [id, hash, navigate]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
      <div className="glass max-w-md w-full p-8 rounded-2xl shadow-xl text-center space-y-6">
        
        {status === 'verifying' && (
          <div className="animate-spin mx-auto rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-600 mb-4"></div>
        )}
        
        {status === 'success' && (
          <CheckCircleIcon className="mx-auto h-20 w-20 text-green-500 mb-4" />
        )}
        
        {status === 'error' && (
          <XCircleIcon className="mx-auto h-20 w-20 text-red-500 mb-4" />
        )}

        <h2 className="text-2xl font-bold text-gray-900">
          {status === 'verifying' ? 'Just a moment...' : status === 'success' ? 'Verified!' : 'Verification Failed'}
        </h2>
        
        <p className="text-gray-600">
          {message}
        </p>

        {status === 'success' && (
          <div className="pt-4">
            <button 
              onClick={() => navigate('/login')}
              className="btn-premium"
            >
              Continue to Login
            </button>
            <p className="text-xs text-gray-400 mt-4">You will be redirected automatically in a few seconds.</p>
          </div>
        )}
        
        {status === 'error' && (
          <div className="pt-4">
             <button 
              onClick={() => navigate('/')}
              className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
            >
              Back to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
