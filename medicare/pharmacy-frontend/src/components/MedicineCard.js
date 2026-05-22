import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function MedicineCard({ medicine, onAddToCart }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col overflow-hidden rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm shadow-xl shadow-gray-200/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/10 hover:-translate-y-1"
    >
      <Link to={`/medicine/${medicine.id}`} className="block">
        <div className="relative h-48 w-full bg-gradient-to-br from-gray-50 to-gray-100">
          {medicine.imageUrl ? (
            <img src={medicine.imageUrl} alt={medicine.name} className="h-full w-full object-cover transition group-hover:scale-105" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
              <span className="text-5xl font-bold text-primary-400/40">💊</span>
            </div>
          )}
          <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 px-3 py-1 text-[10px] font-semibold text-white shadow-lg shadow-primary-500/30">In stock</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{medicine.category || 'General'}</p>
        <Link to={`/medicine/${medicine.id}`} className="line-clamp-2 text-sm font-semibold text-gray-900 transition hover:text-primary-600">
          {medicine.name}
        </Link>
        <p className="line-clamp-2 text-xs text-gray-600">{medicine.description || 'Pharmacy-grade medication.'}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">${Number(medicine.price || 0).toFixed(2)}</span>
          <button
            type="button"
            onClick={() => onAddToCart?.(medicine)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-primary-500/30 transition-all hover:shadow-primary-500/50 hover:-translate-y-0.5"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default MedicineCard;

