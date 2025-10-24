import Image from 'next/image'
import Link from 'next/link'
import type { Agent } from '@/data/agents'

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Link href={`/agents/${agent.slug}`} className="group rounded-lg border p-4 shadow-sm hover:shadow-md transition">
      <div className="flex items-start gap-4">
        <div className="relative h-16 w-16 overflow-hidden rounded-md bg-gray-100">
          <Image src={agent.image} alt={agent.name} fill className="object-cover" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold group-hover:text-primary-600">{agent.name}</h3>
            <span className="text-sm font-medium text-primary-700">${agent.price.toFixed(2)}</span>
          </div>
          <p className="mt-1 line-clamp-2 text-sm text-slate-600">{agent.description}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {agent.tags.map((t) => (
              <span key={t} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-700">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
