import { agents } from '@/data/agents'
import { AgentCard } from '@/components/AgentCard'

export default function AgentsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">All AI Agents</h1>
      <p className="text-slate-600">Browse a growing catalog of production-ready AI agents.</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((a) => (
          <AgentCard key={a.slug} agent={a} />
        ))}
      </div>
    </div>
  )
}
