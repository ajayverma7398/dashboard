import axios from 'axios'
import { User, UserFormData } from '@/types/user'

const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const userService = {
  getAll: async (): Promise<User[]> => {
    const response = await api.get<User[]>('/users')
    return response.data
  },

  getById: async (id: number): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`)
    return response.data
  },

  create: async (data: UserFormData): Promise<User> => {
    const response = await api.post('/users', {
      name: data.name,
      email: data.email,
      phone: data.phone,
      username: data.name.toLowerCase().replace(/\s+/g, ''),
      id: Date.now(), 
      company: { name: data.company },
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
        geo: { lat: '', lng: '' },
      },
      website: '',
    })
    return {
      id: response.data.id || Date.now(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: { name: data.company },
      address: response.data.address || {
        street: '',
        city: '',
        zipcode: '',
      },
    }
  },

  update: async (id: number, data: UserFormData): Promise<User> => {
    const response = await api.put<User>(`/users/${id}`, {
      ...data,
      id,
      company: { name: data.company },
    })
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/users/${id}`)
  },
}

