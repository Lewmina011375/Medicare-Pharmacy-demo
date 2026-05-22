import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { isAdmin, isLoggedIn } from '../services/userService';
import { createMedicine, fetchMedicines, updateMedicine } from '../services/medicineService';
import { fetchAllOrders, updateOrderStatus } from '../services/orderService';
import { fetchPrescriptions, updatePrescriptionStatus } from '../services/prescriptionService';
import api from '../services/apiClient';

function AdminPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'dashboard';
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [prescriptions, setPrescriptions] = useState([]);
  const [prescriptionsLoading, setPrescriptionsLoading] = useState(false);
  const [medicines, setMedicines] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stockQuantity, setStockQuantity] = useState('');
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [supplierName, setSupplierName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [lowStockThreshold, setLowStockThreshold] = useState(10);
  const [reports, setReports] = useState({ sales: null, topMedicines: [], customerActivity: [] });
  const [reportsLoading, setReportsLoading] = useState(false);
  const [salesRange, setSalesRange] = useState('monthly');
  const [settings, setSettings] = useState({ delivery_charge: '5', tax_rate: '0', discount_percent: '0' });
  const [settingsLoading, setSettingsLoading] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login');
      return;
    }
    if (!isAdmin()) {
      navigate('/home');
      return;
    }
    loadStats();
    loadUsers();
    loadOrders();
    loadPrescriptions();
    loadMedicines();
    loadSettings();
  }, [navigate]);

  useEffect(() => {
    if (activeTab === 'reports') loadReports();
  }, [activeTab]);

  async function loadStats() {
    try {
      setStatsLoading(true);
      const { data } = await api.get('/admin/stats');
      setStats(data);
    } catch (e) {
      console.error(e);
    } finally {
      setStatsLoading(false);
    }
  }

  async function loadUsers() {
    try {
      setUsersLoading(true);
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setUsersLoading(false);
    }
  }

  async function loadOrders() {
    try {
      setOrdersLoading(true);
      const data = await fetchAllOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  }

  async function loadPrescriptions() {
    try {
      setPrescriptionsLoading(true);
      const data = await fetchPrescriptions();
      setPrescriptions(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setPrescriptions([]);
    } finally {
      setPrescriptionsLoading(false);
    }
  }

  async function handleOrderStatusChange(orderId, newStatus) {
    try {
      await updateOrderStatus(orderId, newStatus);
      loadOrders();
      loadStats();
    } catch (e) {
      console.error(e);
    }
  }

  async function handlePrescriptionStatusChange(id, status, adminNotes) {
    try {
      await updatePrescriptionStatus(id, status, adminNotes);
      loadPrescriptions();
    } catch (e) {
      console.error(e);
    }
  }

  function handleExportOrders() {
    const csv = [
      ['Order ID', 'User', 'Status', 'Total', 'Date'].join(','),
      ...orders.map((o) =>
        [
          o.id,
          o.user?.fullName || o.user?.email || '-',
          o.status,
          Number(o.totalAmount || 0).toFixed(2),
          o.createdAt || ''
        ].join(',')
      )
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'orders-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  async function loadMedicines() {
    try {
      const data = await fetchMedicines();
      setMedicines(data);
    } catch (e) {
      console.error(e);
    }
  }

  async function loadReports() {
    try {
      setReportsLoading(true);
      const [salesRes, topRes, activityRes] = await Promise.all([
        api.get(`/admin/reports/sales?range=${salesRange}`),
        api.get('/admin/reports/top-medicines?limit=5'),
        api.get('/admin/reports/customer-activity')
      ]);
      setReports({
        sales: salesRes.data,
        topMedicines: topRes.data || [],
        customerActivity: activityRes.data || []
      });
    } catch (e) {
      console.error(e);
    } finally {
      setReportsLoading(false);
    }
  }

  async function loadSettings() {
    try {
      setSettingsLoading(true);
      const { data } = await api.get('/admin/settings');
      setSettings((prev) => ({ ...prev, ...data }));
    } catch (e) {
      console.error(e);
    } finally {
      setSettingsLoading(false);
    }
  }

  async function handleSaveSettings(e) {
    e.preventDefault();
    try {
      await api.put('/admin/settings', settings);
      alert('Settings saved.');
    } catch (e) {
      console.error(e);
      alert('Failed to save settings.');
    }
  }

  async function handleUpdateStock(medicine, newStock) {
    try {
      await updateMedicine(medicine.id, {
        ...medicine,
        stockQuantity: parseInt(newStock, 10) || 0,
        lowStockThreshold: medicine.lowStockThreshold ?? lowStockThreshold,
        supplierName: medicine.supplierName
      });
      loadMedicines();
    } catch (e) {
      console.error(e);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await createMedicine({
        name,
        description: description || null,
        price: parseFloat(price) || 0,
        stockQuantity: parseInt(stockQuantity, 10) || 0,
        category: category || null,
        imageUrl: imageUrl || null,
        supplierName: supplierName || null,
        lowStockThreshold: lowStockThreshold || 10
      });
      setSuccess('Medicine added successfully.');
      setName('');
      setDescription('');
      setPrice('');
      setStockQuantity('');
      setCategory('');
      setImageUrl('');
      setSupplierName('');
      loadMedicines();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add medicine.');
    }
  }

  if (!isLoggedIn() || !isAdmin()) return null;

  return (
    <section className="min-h-screen bg-gradient-to-br from-dark-900 via-primary-900/20 to-dark-900">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">Admin Dashboard</h1>
        <p className="mt-2 text-gray-400">Manage your pharmacy operations with ease</p>
      </motion.div>

      {activeTab === 'dashboard' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider">Total medicines</div>
                <div className="mt-2 text-3xl font-bold text-white">
                  {statsLoading || !stats ? '—' : stats.totalMedicines}
                </div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30">
                <span className="text-2xl">💊</span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider">Total users</div>
                <div className="mt-2 text-3xl font-bold text-white">
                  {statsLoading || !stats ? '—' : stats.totalUsers}
                </div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30">
                <span className="text-2xl">👥</span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider">Active orders</div>
                <div className="mt-2 text-3xl font-bold text-white">
                  {statsLoading || !stats ? '—' : stats.activeOrders}
                </div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30">
                <span className="text-2xl">📦</span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider">Total revenue</div>
                <div className="mt-2 text-3xl font-bold text-white">
                  {statsLoading || !stats ? '—' : `$${Number(stats.totalRevenue || 0).toFixed(2)}`}
                </div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30">
                <span className="text-2xl">💰</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'orders' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Order Management</h2>
            <button
              type="button"
              onClick={handleExportOrders}
              className="rounded-xl border border-primary-500/30 bg-primary-500/10 px-4 py-2 text-xs font-medium text-primary-400 hover:bg-primary-500/20 transition"
            >
              Export report (CSV)
            </button>
          </div>
          {ordersLoading ? (
            <p className="text-sm text-gray-400">Loading orders…</p>
          ) : (
            <div className="max-h-96 overflow-auto rounded-xl border border-primary-500/20 bg-dark-900/50">
              <table className="min-w-full text-left text-xs text-gray-300">
                <thead className="border-b border-primary-500/20 bg-primary-500/5 text-[11px] uppercase tracking-wide text-gray-400">
                  <tr>
                    <th className="px-4 py-3">Order #</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-primary-500/10 hover:bg-primary-500/5 transition">
                      <td className="px-4 py-3 font-medium text-white">{o.id}</td>
                      <td className="px-4 py-3">{o.user?.fullName || o.user?.email || '-'}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                            o.status === 'DELIVERED'
                              ? 'bg-primary-500/20 text-primary-400'
                              : o.status === 'CANCELLED'
                              ? 'bg-red-500/20 text-red-300'
                              : 'bg-primary-500/10 text-gray-300'
                          }`}
                        >
                          {o.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-white">${Number(o.totalAmount || 0).toFixed(2)}</td>
                      <td className="px-4 py-3 text-gray-400">{o.createdAt?.slice(0, 10) || '-'}</td>
                      <td className="px-4 py-3 text-right">
                        {o.status !== 'DELIVERED' && o.status !== 'CANCELLED' && (
                          <select
                            value={o.status}
                            onChange={(e) => handleOrderStatusChange(o.id, e.target.value)}
                            className="rounded-lg border border-primary-500/30 bg-dark-900/50 px-3 py-2 text-[11px] text-white focus:border-primary-500 focus:outline-none"
                          >
                            <option value="PENDING">Pending</option>
                            <option value="CONFIRMED">Confirmed</option>
                            <option value="SHIPPED">Shipped</option>
                            <option value="DELIVERED">Delivered</option>
                            <option value="CANCELLED">Cancelled</option>
                          </select>
                        )}
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                        No orders found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'prescriptions' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm"
        >
          <h2 className="mb-6 text-xl font-semibold text-white">Prescription Management</h2>
          {prescriptionsLoading ? (
            <p className="text-sm text-gray-400">Loading prescriptions…</p>
          ) : (
            <div className="space-y-4">
              {prescriptions.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col gap-4 rounded-xl border border-primary-500/20 bg-dark-900/50 p-5 sm:flex-row sm:items-center sm:justify-between hover:bg-primary-500/5 transition"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white">
                      #{p.id} – {p.user?.fullName || p.user?.email || 'Unknown'}
                    </div>
                    <div className="mt-2 text-xs text-gray-400">
                      {p.fileUrl ? (
                        <a
                          href={p.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-400 hover:underline"
                        >
                          View prescription
                        </a>
                      ) : (
                        'No file'
                      )}
                    </div>
                    <div className="mt-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                          p.status === 'APPROVED'
                            ? 'bg-primary-500/20 text-primary-400'
                            : p.status === 'REJECTED'
                            ? 'bg-red-500/20 text-red-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                    {p.adminNotes && (
                      <p className="mt-2 text-xs text-gray-400">Note: {p.adminNotes}</p>
                    )}
                  </div>
                  {p.status === 'PENDING' && (
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => handlePrescriptionStatusChange(p.id, 'APPROVED', null)}
                        className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const note = prompt('Rejection reason (optional):');
                          handlePrescriptionStatusChange(p.id, 'REJECTED', note || null);
                        }}
                        className="rounded-xl bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-red-500/30 transition hover:shadow-red-500/50 hover:-translate-y-0.5"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {prescriptions.length === 0 && (
                <p className="text-sm text-gray-400">No prescriptions uploaded yet.</p>
              )}
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'inventory' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Inventory Management</h2>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <label>Low-stock alert below:</label>
              <input
                type="number"
                min="0"
                value={lowStockThreshold}
                onChange={(e) => setLowStockThreshold(parseInt(e.target.value, 10) || 10)}
                className="w-20 rounded-xl border border-primary-500/30 bg-dark-900/50 px-3 py-2 text-white focus:border-primary-500 focus:outline-none"
              />
            </div>
          </div>
          <div className="max-h-96 overflow-auto rounded-xl border border-primary-500/20 bg-dark-900/50">
            <table className="min-w-full text-left text-xs text-gray-300">
              <thead className="border-b border-primary-500/20 bg-primary-500/5 text-[11px] uppercase tracking-wide text-gray-400">
                <tr>
                  <th className="px-4 py-3">Medicine</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Alert</th>
                  <th className="px-4 py-3">Supplier</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[...medicines].sort((a, b) => (a.stockQuantity || 0) - (b.stockQuantity || 0)).map((m) => {
                  const threshold = m.lowStockThreshold ?? lowStockThreshold;
                  const isLow = (m.stockQuantity || 0) <= threshold;
                  return (
                    <tr key={m.id} className={`border-b border-primary-500/10 hover:bg-primary-500/5 transition ${isLow ? 'bg-amber-500/5' : ''}`}>
                      <td className="px-4 py-3 font-medium text-white">{m.name}</td>
                      <td className="px-4 py-3">{m.stockQuantity ?? 0}</td>
                      <td className="px-4 py-3">
                        {isLow ? (
                          <span className="rounded-full bg-amber-500/20 px-3 py-1 text-amber-300 font-medium">Low stock</span>
                        ) : (
                          <span className="text-gray-400">OK</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-400">{m.supplierName || '-'}</td>
                      <td className="px-4 py-3 text-right">
                        <input
                          type="number"
                          min="0"
                          defaultValue={m.stockQuantity}
                          onBlur={(e) => {
                            const v = e.target.value;
                            if (v !== String(m.stockQuantity)) handleUpdateStock(m, v);
                          }}
                          className="w-20 rounded-lg border border-primary-500/30 bg-dark-900/50 px-3 py-2 text-white focus:border-primary-500 focus:outline-none"
                        />
                      </td>
                    </tr>
                  );
                })}
                {medicines.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-gray-400">
                      No medicines found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {activeTab === 'payments' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm"
        >
          <h2 className="mb-2 text-xl font-semibold text-white">Payment / Transaction Management</h2>
          <p className="mb-6 text-xs text-gray-400">
            Payments are derived from orders. Delivered = completed. Cancelled = refunded.
          </p>
          {ordersLoading ? (
            <p className="text-sm text-gray-400">Loading…</p>
          ) : (
            <div className="max-h-96 overflow-auto rounded-xl border border-primary-500/20 bg-dark-900/50">
              <table className="min-w-full text-left text-xs text-gray-300">
                <thead className="border-b border-primary-500/20 bg-primary-500/5 text-[11px] uppercase tracking-wide text-gray-400">
                  <tr>
                    <th className="px-4 py-3">Order #</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => {
                    const paymentStatus = o.status === 'CANCELLED' ? 'Refunded' : o.status === 'DELIVERED' ? 'Completed' : 'Pending';
                    return (
                      <tr key={o.id} className="border-b border-primary-500/10 hover:bg-primary-500/5 transition">
                        <td className="px-4 py-3 font-medium text-white">{o.id}</td>
                        <td className="px-4 py-3">{o.user?.fullName || o.user?.email || '-'}</td>
                        <td className="px-4 py-3 font-semibold text-white">${Number(o.totalAmount || 0).toFixed(2)}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                              paymentStatus === 'Completed'
                                ? 'bg-primary-500/20 text-primary-400'
                                : paymentStatus === 'Refunded'
                                ? 'bg-primary-500/10 text-gray-300'
                                : 'bg-amber-500/20 text-amber-300'
                            }`}
                          >
                            {paymentStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-400">{o.createdAt?.slice(0, 10) || '-'}</td>
                      </tr>
                    );
                  })}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-gray-400">
                        No payments yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'reports' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 space-y-6 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm"
        >
          <h2 className="text-xl font-semibold text-white">Reports & Analytics</h2>
          <div className="flex gap-3">
            <select
              value={salesRange}
              onChange={(e) => { setSalesRange(e.target.value); loadReports(); }}
              className="rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-2 text-xs text-white focus:border-primary-500 focus:outline-none"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
            <button
              type="button"
              onClick={loadReports}
              className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5"
            >
              Load reports
            </button>
          </div>
          {reportsLoading ? (
            <p className="text-sm text-gray-400">Loading reports…</p>
          ) : (
            <>
              <div className="rounded-xl border border-primary-500/20 bg-dark-900/50 p-5">
                <h3 className="mb-4 text-sm font-semibold text-white">Sales report ({salesRange})</h3>
                {reports.sales ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-primary-500/10 px-5 py-4">
                      <span className="text-xs text-gray-400">Total sales</span>
                      <div className="text-2xl font-bold text-white">${Number(reports.sales.total || 0).toFixed(2)}</div>
                    </div>
                    <div className="rounded-xl bg-primary-500/10 px-5 py-4">
                      <span className="text-xs text-gray-400">Orders</span>
                      <div className="text-2xl font-bold text-white">{reports.sales.orderCount || 0}</div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-gray-400">Click &quot;Load reports&quot; to generate.</p>
                )}
              </div>
              <div className="rounded-xl border border-primary-500/20 bg-dark-900/50 p-5">
                <h3 className="mb-4 text-sm font-semibold text-white">Most sold medicines</h3>
                {reports.topMedicines?.length > 0 ? (
                  <ul className="space-y-2 text-xs">
                    {reports.topMedicines.map((t, i) => (
                      <li key={i} className="flex justify-between text-gray-300 hover:text-white transition">
                        <span>{t.medicineName}</span>
                        <span className="font-semibold text-primary-400">{t.quantitySold} sold</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-gray-400">No data yet.</p>
                )}
              </div>
              <div className="rounded-xl border border-primary-500/20 bg-dark-900/50 p-5">
                <h3 className="mb-4 text-sm font-semibold text-white">Customer activity (top 10)</h3>
                {reports.customerActivity?.length > 0 ? (
                  <ul className="space-y-2 text-xs">
                    {reports.customerActivity.map((c, i) => (
                      <li key={i} className="flex justify-between text-gray-300 hover:text-white transition">
                        <span>{c.fullName} ({c.email})</span>
                        <span className="font-semibold text-primary-400">{c.orderCount} orders, ${Number(c.totalSpent || 0).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-gray-400">No data yet.</p>
                )}
              </div>
            </>
          )}
        </motion.div>
      )}

      {activeTab === 'settings' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm"
        >
          <h2 className="mb-6 text-xl font-semibold text-white">Settings</h2>
          <form onSubmit={handleSaveSettings} className="space-y-6">
            <div>
              <div className="mb-4 text-xs font-medium text-gray-400 uppercase tracking-wider">System configuration</div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs text-gray-300 mb-2">Delivery charge ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={settings.delivery_charge ?? ''}
                    onChange={(e) => setSettings({ ...settings, delivery_charge: e.target.value })}
                    className="w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white focus:border-primary-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-300 mb-2">Tax rate (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={settings.tax_rate ?? ''}
                    onChange={(e) => setSettings({ ...settings, tax_rate: e.target.value })}
                    className="w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white focus:border-primary-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-300 mb-2">Default discount (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={settings.discount_percent ?? ''}
                    onChange={(e) => setSettings({ ...settings, discount_percent: e.target.value })}
                    className="w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white focus:border-primary-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
            <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5">
              Save Settings
            </button>
          </form>
        </motion.div>
      )}

      {activeTab === 'users' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-2xl border border-primary-500/20 bg-gradient-to-br from-primary-500/10 to-primary-600/5 p-6 shadow-xl shadow-primary-500/10 backdrop-blur-sm"
        >
          <h2 className="mb-6 text-xl font-semibold text-white">Users</h2>
          {usersLoading ? (
            <p className="text-sm text-gray-400">Loading users…</p>
          ) : (
            <div className="max-h-96 overflow-auto rounded-xl border border-primary-500/20 bg-dark-900/50">
              <table className="min-w-full text-left text-xs text-gray-300">
                <thead className="border-b border-primary-500/20 bg-primary-500/5 text-[11px] uppercase tracking-wide text-gray-400">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-primary-500/10 hover:bg-primary-500/5 transition">
                      <td className="px-4 py-3 text-sm font-medium text-white">{u.fullName}</td>
                      <td className="px-4 py-3 text-sm">{u.email}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                          u.role === 'ADMIN' ? 'bg-primary-500/20 text-primary-400' : 'bg-primary-500/10 text-gray-300'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right text-xs">
                        <span className="rounded-full border border-primary-500/30 px-3 py-1 text-gray-300 hover:text-white transition cursor-pointer">
                          Manage
                        </span>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-6 text-center text-sm text-gray-400">
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'medicines' && (
        <>
      <form onSubmit={handleSubmit} className="mb-8 rounded-2xl border border-primary-900/30 bg-gradient-to-br from-primary-900/20 to-dark-900/50 space-y-4 p-6 shadow-xl shadow-primary-500/10">
        {error && <p className="rounded-md bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}
        {success && <p className="rounded-md bg-primary-500/10 px-3 py-2 text-sm text-primary-400">{success}</p>}
        <div>
          <label className="block text-xs font-medium text-white">Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="mt-1 w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-white">Price *</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="mt-1 w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white">Stock quantity *</label>
            <input
              type="number"
              min="0"
              required
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
              className="mt-1 w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-white">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Pain Relief"
            className="mt-1 w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-white">Image URL</label>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/medicine.jpg"
            className="mt-1 w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
          <p className="mt-1 text-[11px] text-gray-400">
            Paste a public image URL. The picture will show on the shop card.
          </p>
        </div>
        <div>
          <label className="block text-xs font-medium text-white">Supplier name</label>
          <input
            type="text"
            value={supplierName}
            onChange={(e) => setSupplierName(e.target.value)}
            placeholder="e.g. PharmaCorp"
            className="mt-1 w-full rounded-xl border border-primary-500/30 bg-dark-900/50 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>
        <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5">
          Add Medicine
        </button>
      </form>
      <div className="rounded-2xl border border-primary-900/30 bg-gradient-to-br from-primary-900/20 to-dark-900/50 p-6 shadow-xl shadow-primary-500/10">
        <h2 className="mb-4 text-lg font-semibold text-white">Current medicines ({medicines.length})</h2>
        <div className="space-y-2">
          {medicines.map((m) => (
            <div key={m.id} className="rounded-xl border border-primary-500/20 bg-dark-900/50 px-4 py-3 text-sm text-white">
              <div className="font-semibold text-primary-400">{m.name}</div>
              <div className="text-gray-400">${Number(m.price).toFixed(2)} • Stock: {m.stockQuantity}</div>
            </div>
          ))}
          {medicines.length === 0 && (
            <p className="text-sm text-gray-400">No medicines added yet.</p>
          )}
        </div>
      </div>
        </>
      )}
      </div>
    </section>
  );
}

export default AdminPage;
