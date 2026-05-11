// src/api/admin.js
import api from './client'

export const adminApi = {
  getSummary: () => api.get('/admin/summary'),
  getUsers:   () => api.get('/admin/users'),
  getListings: (params) => api.get('/listings', { params }),
}

