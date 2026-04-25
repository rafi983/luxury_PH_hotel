import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../services/api';
import Spinner from '../components/Loading/Spinner';
import FadeInOnScroll from '../components/Animation/FadeInOnScroll';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.login(formData);
      if (response.data.status === 'success') {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('userRole', response.data.data.user.role);
        localStorage.setItem('userName', response.data.data.user.name);
        localStorage.setItem('userId', response.data.data.user.id);

        // Redirect based on role
        if (response.data.data.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      }
    } catch (error: any) {
      setErrors({
        submit: error.response?.data?.message || 'Login failed. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-20">
      <FadeInOnScroll className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-normal text-black mb-4 tracking-wide" style={{ letterSpacing: '0.02em' }}>
            Welcome Back
          </h1>
          <p className="text-gray-600 font-light">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.submit && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded text-sm">
              {errors.submit}
            </div>
          )}

          <div>
            <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 border ${
                errors.email ? 'border-red-300' : 'border-gray-300'
              } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-3 border ${
                errors.password ? 'border-red-300' : 'border-gray-300'
              } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-8 py-4 bg-black text-white hover:bg-black/90 transition-all duration-300 font-light text-sm tracking-wide uppercase disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ letterSpacing: '0.1em' }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Spinner size="sm" /> Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </button>

          <div className="text-center text-sm text-gray-600 font-light">
            Don't have an account?{' '}
            <Link to="/register" className="text-black underline hover:no-underline">
              Register here
            </Link>
          </div>
        </form>
      </FadeInOnScroll>
    </div>
  );
};

export default LoginPage;

