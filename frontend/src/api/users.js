// src/api/users.js
import api from './client'
export const usersApi = {
  getPublicProfile: (identifier) => api.get(`/users/${identifier}`),
}

// src/api/messages.js — dans le même fichier pour simplifier
export const messagesApi = {
  getOrCreate:      (d) => api.post('/messages/conversations', d),
  getConversations: ()  => api.get('/messages/conversations'),
  getMessages:      (id)=> api.get(`/messages/conversations/${id}`),
  send:             (id, d) => api.post(`/messages/conversations/${id}`, d),
  getUnreadCount:   ()  => api.get('/messages/unread'),
}