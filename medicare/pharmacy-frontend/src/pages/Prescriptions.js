import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/apiClient';
import { isLoggedIn } from '../services/userService';

function Prescriptions() {
  const navigate = useNavigate();
  const [prescriptions, setPrescriptions] = useState([]);
  const [fileUrl, setFileUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login');
      return;
    }
    load();
  }, [navigate]);

  async function load() {
    try {
      setListLoading(true);
      const { data } = await api.get('/prescriptions/my-prescriptions');
      setPrescriptions(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setPrescriptions([]);
    } finally {
      setListLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!fileUrl?.trim()) return;
    setLoading(true);
    try {
      await api.post('/prescriptions', { fileUrl: fileUrl.trim() });
      setFileUrl('');
      load();
    } catch (err) {
      console.error(err);
      alert('Failed to upload. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (!isLoggedIn()) return null;

  return (
    <section className="mx-auto max-w-2xl px-4 py-10 md:px-6">
      <h1 className="mb-6 text-2xl font-bold text-[#191e2b]">My prescriptions</h1>
      <form onSubmit={handleSubmit} className="mb-8 space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div>
          <label className="block text-xs font-medium text-gray-700">Prescription image URL</label>
          <input
            type="url"
            value={fileUrl}
            onChange={(e) => setFileUrl(e.target.value)}
            placeholder="https://example.com/prescription.jpg"
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#00c6e6] focus:outline-none"
          />
          <p className="mt-1 text-[11px] text-gray-500">
            Paste a public URL to your prescription image. Our team will review it.
          </p>
        </div>
        <button type="submit" disabled={loading} className="btn-primary px-4 py-2 disabled:opacity-60">
          {loading ? 'Submitting…' : 'Submit prescription'}
        </button>
      </form>
      <div>
        <h2 className="mb-3 text-lg font-semibold text-[#191e2b]">Submitted prescriptions</h2>
        {listLoading ? (
          <p className="text-sm text-gray-500">Loading…</p>
        ) : prescriptions.length === 0 ? (
          <p className="text-sm text-gray-500">No prescriptions yet.</p>
        ) : (
          <div className="space-y-2">
            {prescriptions.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm"
              >
                <div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] ${
                      p.status === 'APPROVED'
                        ? 'bg-green-100 text-green-700'
                        : p.status === 'REJECTED'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {p.status}
                  </span>
                  {p.adminNotes && (
                    <span className="ml-2 text-xs text-gray-500">– {p.adminNotes}</span>
                  )}
                </div>
                {p.fileUrl && (
                  <a
                    href={p.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#00c6e6] hover:underline"
                  >
                    View
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Prescriptions;
