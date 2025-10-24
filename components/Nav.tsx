import Link from 'next/link'
import { CartButton } from '@/components/cart/CartButton'

export function Nav() {
  return (
    <header className="border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-semibold">Agentic</Link>
        <nav className="flex items-center gap-6">
          <Link href="/agents" className="hover:text-primary-600">Agents</Link>
          <Link href="/checkout" className="hover:text-primary-600">Checkout</Link>
          <CartButton />
        </nav>
      </div>
    </header>
  )
}
