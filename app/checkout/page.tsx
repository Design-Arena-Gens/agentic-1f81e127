"use client"
import { useState } from 'react'
import { useCart } from '@/components/cart/CartContext'

export default function CheckoutPage() {
  const { state, total, clear } = useCart()
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle')

  const handlePay = async () => {
    setStatus('processing')
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('success')
    clear()
  }

  if (status === 'success') {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Payment successful</h1>
        <p className="mt-2 text-slate-600">Your agents will be delivered by email instantly.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <div className="rounded border p-4">
        <h2 className="font-semibold">Order Summary</h2>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {state.items.map((i) => (
            <li key={i.agent.slug} className="flex justify-between">
              <span>{i.agent.name}</span>
              <span>${i.agent.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t pt-3 font-semibold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
      <div className="rounded border p-4">
        <h2 className="font-semibold">Payment</h2>
        <button
          onClick={handlePay}
          disabled={state.items.length === 0 || status === 'processing'}
          className="mt-3 w-full rounded bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700 disabled:opacity-60"
        >
          {status === 'processing' ? 'Processing...' : 'Pay now'}
        </button>
      </div>
    </div>
  )
}
