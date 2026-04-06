import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { HiOutlineEnvelope } from 'react-icons/hi2';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setSent(true);
      toast.success('Reset link sent to your email');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-warm-50 p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="font-display text-2xl font-bold text-primary-700">MNSS</Link>
        <h2 className="mt-8 font-display text-3xl font-bold text-gray-900">Reset password</h2>
        <p className="mt-2 text-gray-500">We'll send you a link to reset your password</p>

        {sent ? (
          <div className="mt-8 p-6 bg-sage-50 border border-sage-200 rounded-2xl text-center">
            <div className="text-4xl mb-3">📧</div>
            <h3 className="font-display text-lg font-semibold text-sage-700">Check your inbox</h3>
            <p className="text-sm text-gray-600 mt-2">
              We sent a password reset link to <strong>{email}</strong>
            </p>
            <Link to="/login" className="btn-outline mt-6 text-sm">Back to Sign In</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <HiOutlineEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="input-field pl-12" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        )}

        <p className="mt-8 text-center text-sm text-gray-500">
          <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">← Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
}
