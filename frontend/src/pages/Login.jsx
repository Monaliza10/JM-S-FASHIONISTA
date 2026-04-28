import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import useAuthStore from '../store/authStore';

export default function Login() {
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [rememberMe, setRememberMe] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const emailValue = watch('email');

  // Load saved email on component mount
  useEffect(() => {
    const savedEmail = localStorage.getItem('remember_email');
    if (savedEmail) {
      setValue('email', savedEmail);
      setRememberMe(true);
    }
  }, [setValue]);

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError(null);
    const normalizedEmail = data.email.trim().toLowerCase();
    
    // Save email if remember me is checked
    if (rememberMe) {
      localStorage.setItem('remember_email', normalizedEmail);
    } else {
      localStorage.removeItem('remember_email');
    }

    const result = await login({ ...data, email: normalizedEmail });
    setLoading(false);
    
    if (result.success) {
      toast.success('Welcome back!');
      navigate('/welcome');
    } else {
      setServerError(result.message || 'Invalid email or password. Please try again.');
      toast.error('Sign in failed.');
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-white via-gray-50 to-gray-100">
      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-12 lg:px-20 py-12">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-10 text-center lg:text-left animate-fadeIn">
            <Link to="/" className="inline-block mb-8 transform transition hover:scale-105">
              <span className="text-2xl font-black premium-gradient bg-clip-text text-transparent tracking-tight">JM'S Fashionista</span>
            </Link>
            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">Welcome Back</h2>
            <p className="text-gray-600 font-medium">
              Sign in to your account and discover your next favorite piece.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {serverError && (
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg shadow-sm animate-shake">
                <div className="flex gap-3">
                  <span className="text-red-600 text-xl">⚠️</span>
                  <div>
                    <p className="text-sm font-semibold text-red-700 mb-0.5">Authentication Failed</p>
                    <p className="text-sm text-red-600">{serverError}</p>
                  </div>
                </div>
              </div>
            )}
            
            {/* Email Field */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Please enter a valid email address'
                    }
                  })}
                  className={`input-premium w-full px-4 py-3 pl-4 pr-10 transition-all duration-200 border rounded-lg focus:ring-2 focus:ring-offset-0 ${
                    errors.email 
                      ? 'border-red-300 focus:ring-red-200' 
                      : 'border-gray-200 focus:ring-primary-200 focus:border-primary-400'
                  }`}
                  placeholder="jane@example.com"
                  autoComplete="email"
                  disabled={loading}
                />
                {emailValue && !errors.email && (
                  <span className="absolute right-3 top-3.5 text-green-500 text-lg">✓</span>
                )}
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500 font-medium flex items-center gap-1">
                  <span>ℹ️</span> {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="group">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <Link to="/forgot-password" className="text-xs font-bold text-primary-600 hover:text-primary-700 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                  className={`input-premium w-full px-4 py-3 pl-4 pr-12 transition-all duration-200 border rounded-lg focus:ring-2 focus:ring-offset-0 ${
                    errors.password 
                      ? 'border-red-300 focus:ring-red-200' 
                      : 'border-gray-200 focus:ring-primary-200 focus:border-primary-400'
                  }`}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700 transition-colors"
                  disabled={loading}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-500 font-medium flex items-center gap-1">
                  <span>ℹ️</span> {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center pt-2">
              <input 
                id="remember-me" 
                name="remember-me" 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer transition-transform hover:scale-110" 
                disabled={loading}
              />
              <label htmlFor="remember-me" className="ml-3 block text-sm text-gray-700 font-medium cursor-pointer">
                Keep me signed in on this device
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className={`btn-premium py-3 px-4 font-bold tracking-wide w-full transition-all duration-200 flex items-center justify-center gap-2 ${
                  loading ? 'opacity-75' : 'hover:shadow-lg active:shadow-md'
                }`}
              >
                {loading ? (
                  <>
                    <span className="inline-block animate-spin">⏳</span>
                    Signing in...
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <span className="text-lg">→</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-center text-sm text-gray-700">
              Don't have an account?{' '}
              <Link to="/register" className="font-bold text-primary-600 hover:text-primary-700 transition-colors underline decoration-2 underline-offset-4">
                Create One Now
              </Link>
            </p>
            <p className="text-center text-xs text-gray-500 mt-4">
              Need help? <a href="mailto:support@jmsfashionista.com" className="text-primary-600 hover:text-primary-700 font-medium">Contact our support team</a>
            </p>
          </div>
        </div>
      </div>

      {/* Visual Side (Desktop Only) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2000"
          alt="Fashion"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/50 via-primary-900/40 to-primary-900/50 mix-blend-multiply backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
          <div className="max-w-md animate-fadeIn">
            <h1 className="text-5xl font-black text-white mb-6 drop-shadow-2xl leading-tight">The Season's Best.</h1>
            <p className="text-lg text-primary-50 font-medium leading-relaxed drop-shadow-lg mb-8 opacity-95">
              Sign in to manage your orders, save items to your wishlist, and enjoy a faster checkout experience.
            </p>
            <div className="flex justify-center gap-2 drop-shadow-lg">
              <div className="text-3xl">👗</div>
              <div className="text-3xl">👠</div>
              <div className="text-3xl">👜</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
