import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
});

// Add interceptor to include token if available
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;

export const catalogApi = {
  getCategories: () => api.get('/categories').then((res) => res.data),
  getProducts: (params?: any) => api.get('/products', { params }).then((res) => res.data),
  getProduct: (id: number) => api.get(`/products/${id}`).then((res) => res.data),
};
