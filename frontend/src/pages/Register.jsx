import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import useAuthStore from '../store/authStore';

export default function Register() {
  const { register: registerForm, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [serverErrors, setServerErrors] = useState(null);
  const { register } = useAuthStore();
  const navigate = useNavigate();

  const password = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    setServerErrors(null);
    const result = await register({
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      password_confirmation: data.password_confirmation,
    });
    setLoading(false);
    
    if (result.success) {
      toast.success('Registration successful! Please check your email to verify.');
      navigate('/login');
    } else {
      setServerErrors(result.errors);
      toast.error(result.message || 'Registration failed. Please check the form.');
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Visual Side (Desktop Only) */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000"
          alt="Fashion"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-900/40 mix-blend-multiply backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-black text-white mb-6 drop-shadow-2xl">Join the Elite.</h1>
            <p className="text-xl text-primary-50 font-medium leading-relaxed drop-shadow-lg">
              Unlock exclusive collections, personalized styling, and early access to JM'S Fashionista seasonal launches.
            </p>
          </div>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-12 lg:px-20 py-12">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-10 text-center lg:text-left">
            <Link to="/" className="inline-block mb-8">
              <span className="text-2xl font-black premium-gradient bg-clip-text text-transparent tracking-tight">JM'S Fashionista</span>
            </Link>
            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">Create Account</h2>
            <p className="text-gray-500 font-medium">
              Start your premium fashion journey today.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                {...registerForm('name', { required: 'Name is required' })}
                className={`input-premium ${serverErrors?.name ? 'border-red-500' : ''}`}
                placeholder="John Doe"
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
              {serverErrors?.name && <p className="mt-1 text-xs text-red-500">{serverErrors.name[0]}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email address</label>
              <input
                type="email"
                {...registerForm('email', { 
                  required: 'Email is required',
                  pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email format" }
                })}
                className={`input-premium ${serverErrors?.email ? 'border-red-500' : ''}`}
                placeholder="jane@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
              {serverErrors?.email && <p className="mt-1 text-xs text-red-500">{serverErrors.email[0]}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                {...registerForm('password', { 
                  required: 'Password is required',
                  minLength: { value: 8, message: "At least 8 characters" }
                })}
                className={`input-premium ${serverErrors?.password ? 'border-red-500' : ''}`}
                placeholder="••••••••"
              />
              <p className="mt-1 text-[10px] text-gray-400">Must include uppercase, lowercase, and a number.</p>
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
              {serverErrors?.password && <p className="mt-1 text-xs text-red-500">{serverErrors.password[0]}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Confirm Password</label>
              <input
                type="password"
                {...registerForm('password_confirmation', { 
                  required: 'Please confirm password',
                  validate: value => value === password || "Passwords do not match"
                })}
                className="input-premium"
                placeholder="••••••••"
              />
              {errors.password_confirmation && <p className="mt-1 text-xs text-red-500">{errors.password_confirmation.message}</p>}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-premium py-4 font-bold tracking-wide"
              >
                {loading ? 'Processing...' : 'Create Account'}
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Already a member?{' '}
            <Link to="/login" className="font-bold text-primary-600 hover:text-primary-500 transition-colors underline decoration-2 underline-offset-4">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
