import api from './apiClient';

export async function fetchMedicines(query) {
  const url = query ? `/medicines/search?name=${encodeURIComponent(query)}` : '/medicines';
  const { data } = await api.get(url);
  return data;
}

export async function fetchMedicineById(id) {
  const { data } = await api.get(`/medicines/${id}`);
  return data;
}

export async function createMedicine(medicine) {
  const { data } = await api.post('/medicines', medicine);
  return data;
}

export async function updateMedicine(id, medicine) {
  const { data } = await api.put(`/medicines/${id}`, medicine);
  return data;
}

export async function deleteMedicine(id) {
  await api.delete(`/medicines/${id}`);
}

