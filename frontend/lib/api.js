import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Change to production URL
});

export const getArticles = (page = 1) => api.get(`/articles?page=${page}&status=published`);
export const getArticle = (slug) => api.get(`/articles/${slug}`);
export const getCategories = () => api.get('/categories');
export const getSettings = () => api.get('/settings');

export default api;
