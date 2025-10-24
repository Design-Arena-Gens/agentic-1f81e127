"use client"
import Link from 'next/link'
import { useCart } from '@/components/cart/CartContext'

export default function CartPage() {
  const { state, remove, total } = useCart()

  if (state.items.length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-slate-600">Browse agents to get started.</p>
        <Link href="/agents" className="mt-4 inline-block rounded bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700">Explore Agents</Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Your Cart</h1>
      <ul className="divide-y rounded border">
        {state.items.map((i) => (
          <li key={i.agent.slug} className="flex items-center justify-between p-4">
            <div>
              <h3 className="font-medium">{i.agent.name}</h3>
              <p className="text-sm text-slate-600">${i.agent.price.toFixed(2)}</p>
            </div>
            <button onClick={() => remove(i.agent.slug)} className="rounded border px-3 py-1 text-sm hover:bg-slate-50">Remove</button>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between">
        <span className="text-xl font-semibold">Total: ${total.toFixed(2)}</span>
        <Link href="/checkout" className="rounded bg-primary-600 px-6 py-2 font-medium text-white hover:bg-primary-700">Checkout</Link>
      </div>
    </div>
  )
}
