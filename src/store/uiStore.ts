import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { VegType } from '@/types'

interface UiState {
  mode: VegType
  introSeen: boolean
  cartOpen: boolean
  setMode: (mode: VegType) => void
  setIntroSeen: (seen: boolean) => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      mode: 'veg',
      introSeen: false,
      cartOpen: false,

      setMode: (mode) => set({ mode }),
      setIntroSeen: (seen) => set({ introSeen: seen }),
      openCart: () => set({ cartOpen: true }),
      closeCart: () => set({ cartOpen: false }),
      toggleCart: () => set((s) => ({ cartOpen: !s.cartOpen })),
    }),
    {
      name: 'annapoorna-ui',
      partialize: (s) => ({ mode: s.mode, introSeen: s.introSeen }),
    },
  ),
)
