import Image from 'next/image'
import { notFound } from 'next/navigation'
import { agents } from '@/data/agents'
import { AddToCart } from '@/components/cart/AddToCart'

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }))
}

export default function AgentDetail({ params }: { params: { slug: string } }) {
  const agent = agents.find((a) => a.slug === params.slug)
  if (!agent) return notFound()

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2 space-y-4">
        <div className="relative h-64 w-full overflow-hidden rounded-lg bg-gray-100">
          <Image src={agent.image} alt={agent.name} fill className="object-cover" />
        </div>
        <h1 className="text-3xl font-bold">{agent.name}</h1>
        <p className="text-slate-700">{agent.description}</p>
        <div>
          <h3 className="mt-4 font-semibold">Features</h3>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-slate-700">
            {agent.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
      <aside className="space-y-4 rounded-lg border p-4 h-max">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">${agent.price.toFixed(2)}</span>
          <span className="text-sm text-slate-600">one-time</span>
        </div>
        <AddToCart agent={agent} />
        <div>
          <h4 className="font-semibold">Languages</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {agent.localeSupport.map((l) => (
              <span key={l} className="rounded bg-slate-100 px-2 py-0.5 text-xs">{l.toUpperCase()}</span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  )
}
