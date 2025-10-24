"use client"
import Link from 'next/link'
import { useCart } from '@/components/cart/CartContext'

export function CartButton() {
  const { state } = useCart()
  const count = state.items.length
  return (
    <Link href="/cart" className="relative rounded border px-3 py-1 text-sm hover:bg-slate-50">
      Cart
      {count > 0 && (
        <span className="absolute -right-2 -top-2 rounded-full bg-primary-600 px-2 py-0.5 text-xs text-white">
          {count}
        </span>
      )}
    </Link>
  )
}
