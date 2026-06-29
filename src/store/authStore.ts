import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserRole } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  role: UserRole | null
  vendorId: number | null
  setSession: (user: User, token: string) => void
  clearSession: () => void
  isOwner: () => boolean
  isVendor: () => boolean
  isCustomer: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      role: null,
      vendorId: null,

      setSession: (user, token) => {
        localStorage.setItem('auth_token', token)
        set({
          user,
          token,
          role: user.role,
          vendorId: user.vendorId ?? null,
        })
      },

      clearSession: () => {
        localStorage.removeItem('auth_token')
        set({ user: null, token: null, role: null, vendorId: null })
      },

      isOwner: () => get().role === 'owner',
      isVendor: () => get().role === 'vendor',
      isCustomer: () => get().role === 'customer',
    }),
    { name: 'annapoorna-auth' },
  ),
)
