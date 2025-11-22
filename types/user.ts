export interface User {
  id: number
  name: string
  email: string
  phone: string
  company: {
    name: string
  }
  address?: {
    street: string
    city: string
    zipcode: string
    suite?: string
  }
}

export interface UserFormData {
  name: string
  email: string
  phone: string
  company: string
}

export interface ActivityLogEntry {
  id: string
  action: 'added' | 'edited' | 'deleted'
  userName: string
  timestamp: Date
}

