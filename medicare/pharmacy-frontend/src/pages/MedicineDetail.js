import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchMedicineById, fetchMedicines } from '../services/medicineService';

function MedicineDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [medicine, setMedicine] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoaded(false);
    load();
  }, [id]);

  async function load() {
    try {
      let m = null;
      try {
        m = await fetchMedicineById(id);
      } catch {
        const data = await fetchMedicines();
        m = Array.isArray(data) ? data.find((x) => String(x.id) === String(id)) : null;
      }
      setMedicine(m || null);
    } catch (e) {
      console.error(e);
      setMedicine(null);
    } finally {
      setLoaded(true);
    }
  }

  function handleAddToCart() {
    if (!medicine) return;
    const existing = JSON.parse(localStorage.getItem('cart') || '[]');
    const idx = existing.findIndex((i) => i.id === medicine.id);
    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    if (idx >= 0) {
      existing[idx].quantity += qty;
    } else {
      existing.push({ ...medicine, quantity: qty });
    }
    localStorage.setItem('cart', JSON.stringify(existing));
    navigate('/cart');
  }

  if (!loaded) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-10 md:px-6">
        <p className="text-sm text-gray-500">Loading…</p>
      </section>
    );
  }

  if (!medicine) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-10 md:px-6">
        <p className="text-sm text-gray-600">Medicine not found.</p>
        <Link to="/shop" className="mt-4 inline-block text-[#00c6e6] hover:underline">
          Back to shop
        </Link>
      </section>
    );
  }

  const inStock = (medicine.stockQuantity || 0) > 0;

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <Link to="/shop" className="mb-6 inline-flex items-center gap-1 text-xs text-gray-500 hover:text-[#00c6e6]">
        ← Back to shop
      </Link>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:flex">
        <div className="h-48 w-full bg-gray-100 md:h-80 md:w-80 md:shrink-0">
          {medicine.imageUrl ? (
            <img src={medicine.imageUrl} alt={medicine.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#bfc0d1]/50 to-[#00c6e6]/30">
              <span className="text-4xl font-semibold text-[#00c6e6]/50">M</span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-2">
            <span className="rounded-full bg-[#bfc0d1]/50 px-2 py-0.5 text-[11px] text-[#00c6e6]">
              {medicine.category || 'General'}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#191e2b]">{medicine.name}</h1>
          <p className="mt-2 text-sm text-gray-600">
            {medicine.description || 'Pharmacy-grade medication. Follow dosage instructions on the label.'}
          </p>
          <div className="mt-4 flex items-center gap-4">
            <span className="text-2xl font-bold text-[#00c6e6]">${Number(medicine.price || 0).toFixed(2)}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
              }`}
            >
              {inStock ? `In stock (${medicine.stockQuantity})` : 'Out of stock'}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500">Quantity</label>
              <input
                type="number"
                min="1"
                max={medicine.stockQuantity || 99}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-16 rounded border border-gray-200 bg-white px-2 py-1.5 text-sm text-gray-800"
              />
            </div>
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!inStock}
              className="btn-primary px-6 py-2 disabled:opacity-50"
            >
              Add to cart
            </button>
          </div>
          <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <div className="text-xs font-medium text-gray-500">Usage</div>
            <p className="mt-1 text-sm text-gray-600">
              Consult your doctor or pharmacist for dosage instructions. Keep out of reach of children. Store in a cool, dry place.
            </p>
          </div>
          <Link to="/prescriptions" className="mt-4 text-xs text-[#00c6e6] hover:underline">
            Need a prescription? Upload here →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default MedicineDetail;
