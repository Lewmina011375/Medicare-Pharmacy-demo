import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../services/orderService';
import { isLoggedIn, logout } from '../services/userService';

function Checkout() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem('cart') || '[]');
    setItems(existing);
  }, []);

  const total = items.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0);

  async function handlePlaceOrder() {
    if (!isLoggedIn()) {
      navigate('/login');
      return;
    }
    try {
      const payload = items.map((i) => ({ medicineId: i.id, quantity: i.quantity }));
      await createOrder(payload);
      localStorage.removeItem('cart');
      setItems([]);
      alert('Order placed successfully.');
      navigate('/orders');
    } catch (e) {
      console.error(e);
      const isAuthError = e.response?.status === 401
        || e.response?.data?.message?.toLowerCase().includes('authorization')
        || e.response?.data?.message?.toLowerCase().includes('invalid token');
      if (isAuthError) {
        logout();
        navigate('/login', { state: { from: 'checkout', message: 'Please log in to place your order.' } });
        return;
      } else {
        const msg = e.response?.data?.message || 'Failed to place order. Please try again.';
        alert(msg);
      }
    }
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-10 md:px-6">
        <h1 className="mb-4 text-2xl font-bold text-[#191e2b]">Checkout</h1>
        <p className="text-sm text-gray-600">Your cart is empty. Add items to continue.</p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="btn-primary mt-4 px-4 py-2"
        >
          Continue shopping
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <h1 className="mb-6 text-2xl font-bold text-[#191e2b]">Checkout</h1>
      <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white shadow-sm">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-4 px-4 py-3">
            <div>
              <div className="text-sm font-medium text-gray-900">{item.name}</div>
              <div className="text-xs text-gray-500">
                ${Number(item.price || 0).toFixed(2)} x {item.quantity}
              </div>
            </div>
            <div className="text-sm font-medium text-gray-900">
              ${(Number(item.price || 0) * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between text-sm text-gray-700">
        <span>Total</span>
        <span className="text-lg font-bold text-[#00c6e6]">${total.toFixed(2)}</span>
      </div>
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => navigate('/cart')}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          Back to cart
        </button>
        <button
          type="button"
          onClick={handlePlaceOrder}
          className="btn-primary flex-1 px-4 py-2"
        >
          Place order
        </button>
      </div>
    </section>
  );
}

export default Checkout;
