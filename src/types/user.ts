export type UserRole = 'owner' | 'vendor' | 'customer'

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  vendorId?: number
}

export interface AuthSession {
  user: User | null
  token: string | null
}
