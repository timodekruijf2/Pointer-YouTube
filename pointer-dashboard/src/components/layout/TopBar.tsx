'use client'

import { usePathname } from 'next/navigation'
import { Menu, FolderOpen, Plus } from 'lucide-react'
import { useDashboardStore } from '@/stores/dashboardStore'
import { PointerButton } from '@/components/ui/PointerButton'
import Link from 'next/link'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Home',
  '/dashboard/stats': 'Pointer Stats',
  '/dashboard/ideas': 'Ideeën Generator',
  '/dashboard/titles': 'Titel Generator',
  '/dashboard/thumbnails': 'Thumbnail Generator',
  '/dashboard/scripts': 'Script Generator',
  '/dashboard/community': 'Community Posts',
  '/dashboard/descriptions': 'Beschrijvingen',
  '/dashboard/hashtags': 'Hashtag Generator',
  '/dashboard/analyzer': 'Analyzer',
  '/dashboard/outliers': 'Outlier Explorer',
  '/dashboard/projects': 'Alle Projecten',
}

interface TopBarProps {
  onMenuClick: () => void
}

export function TopBar({ onMenuClick }: TopBarProps) {
  const pathname = usePathname()
  const { activeProjectId } = useDashboardStore()

  const title = pageTitles[pathname] || 'Dashboard'

  return (
    <header className="h-14 shrink-0 flex items-center justify-between px-4 md:px-6 bg-[#0a0a0a] border-b border-[#1f1f1f]">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-1.5 text-pointer-muted hover:text-white transition-colors"
        >
          <Menu size={20} />
        </button>
        <h2 className="text-base font-semibold text-white">{title}</h2>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Active project indicator */}
        <ProjectIndicator activeProjectId={activeProjectId} />

        {/* New project button */}
        <Link href="/dashboard/projects">
          <PointerButton variant="secondary" size="sm">
            <Plus size={14} />
            <span className="hidden sm:inline">Nieuw Project</span>
          </PointerButton>
        </Link>
      </div>
    </header>
  )
}

function ProjectIndicator({ activeProjectId }: { activeProjectId: string | null }) {
  if (!activeProjectId) {
    return (
      <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-btn bg-[#141414] border border-[#2a2a2a] text-pointer-muted text-xs">
        <FolderOpen size={13} />
        Geen project geselecteerd
      </div>
    )
  }

  return (
    <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-btn bg-[#141414] border border-[#2a2a2a] text-pointer-secondary text-xs">
      <FolderOpen size={13} className="text-[#FF5362]" />
      <span className="max-w-[160px] truncate">Project actief</span>
    </div>
  )
}
