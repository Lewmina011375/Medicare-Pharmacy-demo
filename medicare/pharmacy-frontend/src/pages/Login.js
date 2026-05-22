import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { login } from '../services/userService';
import api from '../services/apiClient';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [seedMsg, setSeedMsg] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const fromCheckout = location.state?.from === 'checkout';
  const redirectTo = fromCheckout ? '/checkout' : '/home';

  const infoMessage = location.state?.message;

  async function handleSeedAdmin() {
    try {
      const { data } = await api.post('/auth/seed-admin');
      setSeedMsg(data.message || 'Admin created.');
    } catch (e) {
      setSeedMsg(e.response?.data?.message || 'Failed to create admin.');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      setLoading(true);
      await login(email, password);
      navigate(redirectTo);
    } catch (err) {
      console.error(err);
      setError('Invalid email or password.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto flex max-w-md flex-col px-4 py-10 md:px-0">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="mb-2 text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Welcome back</h1>
        <p className="mb-6 text-sm text-gray-600">
          {fromCheckout ? 'Log in to complete your order.' : 'Log in to manage orders, track deliveries, and repeat purchases instantly.'}
        </p>
      </motion.div>
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        onSubmit={handleSubmit} className="rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm p-8 shadow-xl shadow-gray-200/50 space-y-4"
      >
        {infoMessage && <p className="rounded-md bg-primary-50 px-3 py-2 text-xs text-primary-600">{infoMessage}</p>}
        {error && <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">{error}</p>}
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-gray-200/50 bg-white/80 backdrop-blur-sm px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 shadow-lg shadow-gray-200/50"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-gray-200/50 bg-white/80 backdrop-blur-sm px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 shadow-lg shadow-gray-200/50"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5 disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
        <p className="pt-2 text-xs text-gray-600">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-primary-600 hover:underline font-medium">
            Create one
          </Link>
          .
        </p>
        <p className="pt-2 text-xs text-gray-500">
          Admin?{' '}
          <button type="button" onClick={handleSeedAdmin} className="text-primary-600 hover:underline font-medium">
            Create admin account
          </button>
          {seedMsg && <span className="ml-2 text-primary-600">{seedMsg}</span>}
        </p>
      </motion.form>
    </section>
  );
}

export default Login;

