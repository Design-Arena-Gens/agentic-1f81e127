"use client"
import { Agent } from '@/data/agents'
import { useCart } from '@/components/cart/CartContext'

export function AddToCart({ agent }: { agent: Agent }) {
  const { add } = useCart()
  return (
    <button
      onClick={() => add(agent)}
      className="w-full rounded bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700"
    >
      Add to cart
    </button>
  )
}
