import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import MedicineCard from '../components/MedicineCard';
import { fetchMedicines } from '../services/medicineService';

function Shop() {
  const [searchParams] = useSearchParams();
  const [medicines, setMedicines] = useState([]);
  const [query, setQuery] = useState(searchParams.get('q') || searchParams.get('category') || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = searchParams.get('q') || searchParams.get('category') || '';
    setQuery(q);
    load(q || undefined);
  }, [searchParams.get('q'), searchParams.get('category')]);

  async function load(searchTerm) {
    try {
      setLoading(true);
      const data = await fetchMedicines(searchTerm);
      setMedicines(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    load(query);
  }

  function handleAddToCart(medicine) {
    const existing = JSON.parse(localStorage.getItem('cart') || '[]');
    const idx = existing.findIndex((i) => i.id === medicine.id);
    if (idx >= 0) {
      existing[idx].quantity += 1;
    } else {
      existing.push({ ...medicine, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(existing));
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Shop Medicines</h1>
          <p className="mt-2 text-sm text-gray-600">Search our catalogue and add items to your cart.</p>
        </div>
        <form onSubmit={handleSearch} className="flex w-full max-w-md gap-2">
          <input
            type="search"
            placeholder="Search by medicine name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-xl border border-gray-200/50 bg-white/80 backdrop-blur-sm px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 shadow-lg shadow-gray-200/50"
          />
          <button type="submit" className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5">Search</button>
        </form>
      </motion.div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-500"></div>
            <p className="text-sm font-medium text-gray-500">Loading medicines...</p>
          </div>
        </div>
      ) : medicines.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20"
        >
          <span className="text-6xl">💊</span>
          <p className="mt-4 text-lg font-semibold text-gray-900">No medicines found</p>
          <p className="mt-2 text-sm text-gray-600">Try adjusting your search criteria</p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {medicines.map((m) => (
            <MedicineCard key={m.id} medicine={m} onAddToCart={handleAddToCart} />
          ))}
        </motion.div>
      )}
    </section>
  );
}

export default Shop;

