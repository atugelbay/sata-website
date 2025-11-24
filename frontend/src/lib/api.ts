import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

// Create axios instance with default config
const api = axios.create({
  baseURL: `${API_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api

// Auth API
export const authAPI = {
  register: (data: { email: string; password: string; name: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  getProfile: () => api.get('/profile'),
  updateProfile: (data: any) => api.put('/profile', data),
}

// Projects API
export const projectsAPI = {
  getAll: (featured?: boolean) =>
    api.get('/projects', { params: { featured } }),
  getOne: (id: number) => api.get(`/projects/${id}`),
  create: (data: any) => api.post('/admin/projects', data),
  update: (id: number, data: any) => api.put(`/admin/projects/${id}`, data),
  delete: (id: number) => api.delete(`/admin/projects/${id}`),
}

// Contacts API
export const contactsAPI = {
  create: (data: { name: string; email: string; message: string }) =>
    api.post('/contacts', data),
  getAll: (status?: string) =>
    api.get('/admin/contacts', { params: { status } }),
  getOne: (id: number) => api.get(`/admin/contacts/${id}`),
  updateStatus: (id: number, status: string) =>
    api.put(`/admin/contacts/${id}/status`, { status }),
  delete: (id: number) => api.delete(`/admin/contacts/${id}`),
}

// Users API
export const usersAPI = {
  getAll: () => api.get('/admin/users'),
  getOne: (id: number) => api.get(`/admin/users/${id}`),
  update: (id: number, data: any) => api.put(`/admin/users/${id}`, data),
  delete: (id: number) => api.delete(`/admin/users/${id}`),
}
