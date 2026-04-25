import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../services/api';
import Spinner from '../components/Loading/Spinner';
import FadeInOnScroll from '../components/Animation/FadeInOnScroll';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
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
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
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
      const response = await authApi.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      if (response.data.status === 'success') {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('userRole', response.data.data.user.role);
        localStorage.setItem('userName', response.data.data.user.name);
        localStorage.setItem('userId', response.data.data.user.id);

        navigate('/');
      }
    } catch (error: any) {
      setErrors({
        submit: error.response?.data?.message || 'Registration failed. Please try again.',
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
            Create Account
          </h1>
          <p className="text-gray-600 font-light">Join Luxury PH Hotel</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.submit && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded text-sm">
              {errors.submit}
            </div>
          )}

          <div>
            <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border ${
                errors.name ? 'border-red-300' : 'border-gray-300'
              } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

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

          <div>
            <label className="block text-sm text-gray-700 mb-2 font-light tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full px-4 py-3 border ${
                errors.confirmPassword ? 'border-red-300' : 'border-gray-300'
              } focus:outline-none focus:border-black transition-colors duration-300 font-light`}
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-8 py-4 bg-black text-white hover:bg-black/90 transition-all duration-300 font-light text-sm tracking-wide uppercase disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ letterSpacing: '0.1em' }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Spinner size="sm" /> Creating account...
              </span>
            ) : (
              'Create Account'
            )}
          </button>

          <div className="text-center text-sm text-gray-600 font-light">
            Already have an account?{' '}
            <Link to="/login" className="text-black underline hover:no-underline">
              Sign in here
            </Link>
          </div>
        </form>
      </FadeInOnScroll>
    </div>
  );
};

export default RegisterPage;

