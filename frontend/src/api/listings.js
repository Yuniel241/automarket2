// src/api/listings.js
import api from './client'
export const listingsApi = {
  getAll:       (p)  => api.get('/listings', { params: p }),
  getById:      (id) => api.get(`/listings/${id}`),
  getMyListings:(p)  => api.get('/listings/me/listings', { params: p }),
  getBrands:    ()   => api.get('/listings/brands'),
  create:       (fd) => api.post('/listings', fd, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update:       (id, d) => api.put(`/listings/${id}`, d),
  delete:       (id) => api.delete(`/listings/${id}`),
  addImages:    (listingId, fd) => api.post(`/upload/listing/${listingId}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } }),
  deleteImage:  (imageId) => api.delete(`/upload/image/${imageId}`),
}