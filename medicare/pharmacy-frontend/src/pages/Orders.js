import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchMyOrders } from '../services/orderService';
import { isLoggedIn } from '../services/userService';

function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login');
      return;
    }
    load();
  }, [navigate]);

  async function load() {
    try {
      setLoading(true);
      const data = await fetchMyOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-10 md:px-6">
        <p className="text-sm text-gray-500">Loading orders...</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <h1 className="mb-6 text-2xl font-bold text-[#191e2b]">My orders</h1>
      {orders.length === 0 ? (
        <p className="text-sm text-gray-600">You have no orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Order #{order.id}</span>
                <span className="rounded-full bg-[#bfc0d1]/50 px-2 py-0.5 text-[#00c6e6]">{order.status || 'PENDING'}</span>
              </div>
              <div className="mt-2 space-y-1">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-gray-700">
                    <span>{item.medicine?.name || item.medicineName || 'Medicine'}</span>
                    <span>{item.quantity} × ${Number(item.price || 0).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 text-right text-sm font-semibold text-[#00c6e6]">
                Total: ${Number(order.totalAmount || 0).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;
