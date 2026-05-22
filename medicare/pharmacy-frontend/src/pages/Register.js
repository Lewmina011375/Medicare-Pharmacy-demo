import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { register } from '../services/userService';

function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('USER');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      setLoading(true);
      await register({ fullName, email, password, role });
      navigate('/home');
    } catch (err) {
      console.error('Register error:', err);
      const msg = err.response?.data?.message || err.message;
      const status = err.response?.status;
      if (msg?.toLowerCase().includes('already') || status === 400) {
        setError('This email is already registered. Try logging in or use a different email.');
      } else if (!err.response) {
        setError('Cannot reach server. Is the backend running on http://localhost:8080?');
      } else if (status === 500) {
        setError('Server error. Check if SQL Server is running and the database exists.');
      } else {
        setError(msg || 'Could not create account. Try a different email.');
      }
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
        <h1 className="mb-2 text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Create your account</h1>
        <p className="mb-6 text-sm text-gray-600">
          Save your details, manage prescriptions, and reorder in a few taps.
        </p>
      </motion.div>
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm px-6 py-6 shadow-xl shadow-gray-200/50"
      >
        {error && <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">{error}</p>}
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700">Full name</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-gray-200/50 bg-white/80 backdrop-blur-sm px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 shadow-lg shadow-gray-200/50"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-gray-200/50 bg-white/80 backdrop-blur-sm px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 shadow-lg shadow-gray-200/50"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-gray-200/50 bg-white/80 backdrop-blur-sm px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 shadow-lg shadow-gray-200/50"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700">Account type</label>
          <div className="mt-1 flex gap-4 text-xs text-gray-700">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="USER"
                checked={role === 'USER'}
                onChange={(e) => setRole(e.target.value)}
                className="h-3 w-3 accent-primary-500"
              />
              <span>Customer</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="ADMIN"
                checked={role === 'ADMIN'}
                onChange={(e) => setRole(e.target.value)}
                className="h-3 w-3 accent-primary-500"
              />
              <span>Admin</span>
            </label>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5 disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
        <p className="pt-2 text-xs text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 hover:underline font-medium">
            Log in
          </Link>
          .
        </p>
      </motion.form>
    </section>
  );
}

export default Register;

