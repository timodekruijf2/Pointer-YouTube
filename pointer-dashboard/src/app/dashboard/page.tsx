import { createClient } from '@/lib/supabase/server'
import { FolderOpen, Lightbulb, FileText, Plus, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { Project } from '@/types/database'

async function getDashboardData() {
  const supabase = await createClient()

  const [
    { count: activeCount },
    { count: monthIdeasCount },
    { count: totalItemsCount },
    { data: activeProjects },
  ] = await Promise.all([
    supabase
      .from('projects')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active'),
    supabase
      .from('saved_items')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()),
    supabase
      .from('saved_items')
      .select('*', { count: 'exact', head: true }),
    supabase
      .from('projects')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(20),
  ])

  return {
    activeCount: activeCount ?? 0,
    monthIdeasCount: monthIdeasCount ?? 0,
    totalItemsCount: totalItemsCount ?? 0,
    activeProjects: (activeProjects ?? []) as Project[],
  }
}

function formatDateLong(): string {
  return new Date().toLocaleDateString('nl-NL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function formatLiveDate(date: string | null): string {
  if (!date) return 'Geen datum'
  return new Date(date).toLocaleDateString('nl-NL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const priorityColors: Record<string, string> = {
  low: '#22c55e',
  medium: '#f97316',
  high: '#ef4444',
}

const priorityLabels: Record<string, string> = {
  low: 'Laag',
  medium: 'Midden',
  high: 'Hoog',
}

export default async function DashboardHomePage() {
  const { activeCount, monthIdeasCount, totalItemsCount, activeProjects } =
    await getDashboardData()

  const stats = [
    {
      label: 'Lopende projecten',
      value: activeCount,
      icon: FolderOpen,
    },
    {
      label: 'Opgeslagen ideeën',
      value: monthIdeasCount,
      icon: Lightbulb,
    },
    {
      label: 'Gegenereerde content',
      value: totalItemsCount,
      icon: FileText,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-white">Welkom terug</h1>
        <p className="text-pointer-muted text-sm mt-1">{formatDateLong()}</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-card border border-pointer-border bg-[#141414] p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon size={20} className="text-[#FF5362]" />
            </div>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-pointer-muted mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* New project button */}
      <Link href="/dashboard/projects">
        <button className="inline-flex items-center gap-2 rounded-btn bg-[#FF5362] px-4 py-2 text-sm font-medium text-white hover:brightness-110 transition-all">
          <Plus size={16} />
          Nieuw Project
        </button>
      </Link>

      {/* Active projects */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-lg font-semibold text-white">Lopende projecten</h2>
          <span className="inline-flex items-center justify-center rounded-pill bg-[#FF5362]/10 text-[#FF5362] text-xs font-medium px-2 py-0.5">
            {activeCount}
          </span>
        </div>

        {activeProjects.length === 0 ? (
          <div className="rounded-card border border-pointer-border bg-[#141414] p-8 text-center">
            <FolderOpen size={32} className="text-pointer-muted mx-auto mb-3" />
            <p className="text-pointer-secondary text-sm mb-1">
              Nog geen projecten.
            </p>
            <p className="text-pointer-muted text-xs mb-4">
              Maak je eerste aan.
            </p>
            <Link href="/dashboard/projects">
              <button className="inline-flex items-center gap-2 rounded-btn bg-[#FF5362] px-4 py-2 text-sm font-medium text-white hover:brightness-110 transition-all">
                <Plus size={14} />
                Project aanmaken
              </button>
            </Link>
          </div>
        ) : (
          <div className="rounded-card border border-pointer-border bg-[#141414] overflow-hidden">
            {/* Table header */}
            <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_80px_100px] gap-4 px-4 py-2.5 border-b border-pointer-border text-xs text-pointer-muted font-medium">
              <span>Projectnaam</span>
              <span>Livegangsdatum</span>
              <span>Prioriteit</span>
              <span>Items</span>
              <span>Actie</span>
            </div>

            {/* Rows */}
            {activeProjects.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

async function ProjectRow({ project }: { project: Project }) {
  const supabase = await createClient()
  const { count } = await supabase
    .from('saved_items')
    .select('*', { count: 'exact', head: true })
    .eq('project_id', project.id)

  const itemCount = count ?? 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_80px_100px] gap-2 md:gap-4 px-4 py-3 border-b border-pointer-border last:border-b-0 hover:bg-[#1a1a1a] transition-colors">
      {/* Name */}
      <div className="flex items-center gap-2">
        <FolderOpen size={14} className="text-pointer-muted shrink-0" />
        <span className="text-sm text-white font-medium truncate">{project.name}</span>
      </div>

      {/* Live date */}
      <div className="flex items-center">
        <span className={`text-sm ${project.live_date ? 'text-pointer-secondary' : 'text-pointer-muted'}`}>
          {formatLiveDate(project.live_date)}
        </span>
      </div>

      {/* Priority */}
      <div className="flex items-center gap-1.5">
        <span
          className="h-2 w-2 rounded-full shrink-0"
          style={{ backgroundColor: priorityColors[project.priority] }}
        />
        <span className="text-sm text-pointer-secondary">
          {priorityLabels[project.priority]}
        </span>
      </div>

      {/* Items count */}
      <div className="flex items-center">
        <span className="text-sm text-pointer-secondary">{itemCount}</span>
      </div>

      {/* Action */}
      <div className="flex items-center">
        <Link
          href={`/dashboard/projects/${project.id}`}
          className="inline-flex items-center gap-1 text-xs text-[#FF5362] hover:text-[#ff6b78] transition-colors"
        >
          Naar project
          <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  )
}
