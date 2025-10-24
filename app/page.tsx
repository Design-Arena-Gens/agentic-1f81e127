import Link from 'next/link'
import { agents } from '@/data/agents'
import { AgentCard } from '@/components/AgentCard'

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Buy AI Agents for Every Task</h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          Discover, compare, and purchase production-ready AI agents with global language support.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link href="/agents" className="rounded bg-primary-600 px-6 py-3 font-medium text-white hover:bg-primary-700">
            Explore Agents
          </Link>
          <Link href="#featured" className="rounded border px-6 py-3 font-medium hover:bg-slate-50">
            View Featured
          </Link>
        </div>
      </section>

      <section id="featured" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Agents</h2>
          <Link href="/agents" className="text-primary-600 hover:text-primary-700">View all</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((a) => (
            <AgentCard key={a.slug} agent={a} />
          ))}
        </div>
      </section>
    </div>
  )
}
