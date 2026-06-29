import { useCartStore } from '@/store/cartStore'

export function useCart() {
  const lines = useCartStore((s) => s.lines)
  const addItem = useCartStore((s) => s.addItem)
  const removeItem = useCartStore((s) => s.removeItem)
  const updateQty = useCartStore((s) => s.updateQty)
  const clearCart = useCartStore((s) => s.clearCart)
  const total = useCartStore((s) => s.total)
  const shipping = useCartStore((s) => s.shipping)

  return {
    lines,
    addItem,
    removeItem,
    updateQty,
    clearCart,
    total: total(),
    shipping: shipping(),
    count: lines.reduce((n, l) => n + l.qty, 0),
  }
}
