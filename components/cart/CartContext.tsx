"use client"
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import type { Agent } from '@/data/agents'

type CartItem = { agent: Agent; quantity: number }

type CartState = { items: CartItem[] }

type CartAction =
  | { type: 'ADD'; agent: Agent }
  | { type: 'REMOVE'; slug: string }
  | { type: 'CLEAR' }

const CartCtx = createContext<{
  state: CartState
  add: (agent: Agent) => void
  remove: (slug: string) => void
  clear: () => void
  total: number
}>({ state: { items: [] }, add: () => {}, remove: () => {}, clear: () => {}, total: 0 })

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const exists = state.items.find((i) => i.agent.slug === action.agent.slug)
      if (exists) return state
      return { items: [...state.items, { agent: action.agent, quantity: 1 }] }
    }
    case 'REMOVE': {
      return { items: state.items.filter((i) => i.agent.slug !== action.slug) }
    }
    case 'CLEAR':
      return { items: [] }
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] }, () => {
    if (typeof window === 'undefined') return { items: [] }
    try {
      const raw = window.localStorage.getItem('agentic_cart')
      return raw ? JSON.parse(raw) : { items: [] }
    } catch {
      return { items: [] }
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('agentic_cart', JSON.stringify(state))
    } catch {}
  }, [state])

  const add = (agent: Agent) => dispatch({ type: 'ADD', agent })
  const remove = (slug: string) => dispatch({ type: 'REMOVE', slug })
  const clear = () => dispatch({ type: 'CLEAR' })

  const total = useMemo(() => state.items.reduce((sum, i) => sum + i.agent.price * i.quantity, 0), [state.items])

  return <CartCtx.Provider value={{ state, add, remove, clear, total }}>{children}</CartCtx.Provider>
}

export function useCart() {
  return useContext(CartCtx)
}
