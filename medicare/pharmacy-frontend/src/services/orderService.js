import api from './apiClient';

export async function createOrder(items) {
  const { data } = await api.post('/orders', items);
  return data;
}

export async function fetchMyOrders() {
  const { data } = await api.get('/orders/my-orders');
  return data;
}

export async function fetchAllOrders() {
  const { data } = await api.get('/orders');
  return data;
}

export async function updateOrderStatus(id, status) {
  const { data } = await api.patch(`/orders/${id}/status`, { status });
  return data;
}

