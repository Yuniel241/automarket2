// src/api/auth.js
import api from './client'
export const authApi = {
  register:      (d) => api.post('/auth/register', d),
  login:         (d) => api.post('/auth/login', d),
  getMe:         ()  => api.get('/auth/me'),
  updateProfile: (d) => api.put('/auth/profile', d),
  uploadAvatar:  (fd) => api.post('/upload/avatar', fd, { headers: { 'Content-Type': 'multipart/form-data' } }),
}