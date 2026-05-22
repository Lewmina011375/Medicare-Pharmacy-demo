import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem('cart') || '[]');
    setItems(existing);
  }, []);

  const total = items.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0);

  function handleProceedToCheckout() {
    navigate('/checkout');
  }

  function handleQuantityChange(id, delta) {
    const next = items
      .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
      .filter((i) => i.quantity > 0);
    setItems(next);
    localStorage.setItem('cart', JSON.stringify(next));
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="mb-4 text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Your Cart</h1>
      </motion.div>
      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20"
        >
          <span className="text-6xl">🛒</span>
          <p className="mt-4 text-lg font-semibold text-gray-900">Your cart is empty</p>
          <p className="mt-2 text-sm text-gray-600">Start by adding some items from our shop</p>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="mt-6 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5"
          >
            Browse Medicines
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="divide-y divide-gray-200/50 rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm shadow-xl shadow-gray-200/50">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center justify-between gap-4 px-6 py-4"
              >
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-900">{item.name}</div>
                  <div className="text-xs text-gray-500">
                    ${Number(item.price || 0).toFixed(2)} each
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(item.id, -1)}
                    className="h-8 w-8 rounded-full border border-gray-300 text-sm text-gray-600 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-600 transition"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-medium text-gray-900">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(item.id, 1)}
                    className="h-8 w-8 rounded-full border border-gray-300 text-sm text-gray-600 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-600 transition"
                  >
                    +
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="rounded-2xl border border-gray-200/50 bg-white/90 backdrop-blur-sm p-6 shadow-xl shadow-gray-200/50">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Total</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">${total.toFixed(2)}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleProceedToCheckout}
            className="w-full rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5"
          >
            Proceed to Checkout
          </button>
        </motion.div>
      )}
    </section>
  );
}

export default Cart;

