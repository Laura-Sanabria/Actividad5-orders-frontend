const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://actividad5-orders-api.onrender.com/api/v1';

import axios from 'axios';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Orders
export const getOrders = (page: number = 1, limit: number = 10) =>
  api.get(`/orders?page=${page}&limit=${limit}`);

export const getOrder = (id: number) => api.get(`/orders/${id}`);

export const createOrder = (data: { customerId: number; items: { productId: number; quantity: number }[] }) =>
  api.post('/orders', data);

// Products
export const getProducts = () => api.get('/products');

export const getProduct = (id: number) => api.get(`/products/${id}`);

// Health
export const getHealth = () => api.get('/health');

export default api;