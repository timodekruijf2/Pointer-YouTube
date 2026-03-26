'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  House,
  BarChart2,
  Lightbulb,
  Type,
  Image,
  FileText,
  MessageSquare,
  AlignLeft,
  Hash,
  ScanLine,
  TrendingUp,
  FolderOpen,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { AIModelBadge } from '@/components/ui/AIModelBadge'
import { UserMenu } from '@/components/layout/UserMenu'

interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ size?: number; className?: string }>
}

interface NavGroup {
  title: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    title: 'OVERZICHT',
    items: [
      { label: 'Home', href: '/dashboard', icon: House },
      { label: 'Pointer Stats', href: '/dashboard/stats', icon: BarChart2 },
    ],
  },
  {
    title: 'GENERATORS',
    items: [
      { label: 'Ideeën', href: '/dashboard/ideas', icon: Lightbulb },
      { label: 'Titels', href: '/dashboard/titles', icon: Type },
      { label: 'Thumbnails', href: '/dashboard/thumbnails', icon: Image },
      { label: 'Scripts', href: '/dashboard/scripts', icon: FileText },
      { label: 'Community Posts', href: '/dashboard/community', icon: MessageSquare },
      { label: 'Beschrijvingen', href: '/dashboard/descriptions', icon: AlignLeft },
      { label: 'Hashtags', href: '/dashboard/hashtags', icon: Hash },
    ],
  },
  {
    title: 'ANALYSE',
    items: [
      { label: 'Analyzer', href: '/dashboard/analyzer', icon: ScanLine },
      { label: 'Outlier Explorer', href: '/dashboard/outliers', icon: TrendingUp },
    ],
  },
  {
    title: 'PROJECTEN',
    items: [
      { label: 'Alle Projecten', href: '/dashboard/projects', icon: FolderOpen },
    ],
  },
]

interface SidebarProps {
  mobileOpen: boolean
  onMobileClose: () => void
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname()

  function isActive(href: string) {
    if (href === '/dashboard') return pathname === '/dashboard'
    return pathname.startsWith(href)
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0f0f0f] border-r border-[#1f1f1f]">
      {/* Logo */}
      <div className="px-5 pt-5 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-bold tracking-widest text-white text-base">POINTER</h1>
            <div className="w-6 h-0.5 bg-[#FF5362] mt-1" />
            <p className="text-xs text-pointer-muted mt-1">AI Dashboard</p>
          </div>
          {/* Mobile close button */}
          <button
            onClick={onMobileClose}
            className="lg:hidden p-1 text-pointer-muted hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-5">
        {navGroups.map((group) => (
          <div key={group.title}>
            <p className="px-2 mb-1.5 text-[10px] font-semibold tracking-wider text-pointer-muted uppercase">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch
                    onClick={onMobileClose}
                    className={cn(
                      'flex items-center gap-2.5 rounded-btn px-2.5 py-1.5 text-sm transition-colors',
                      active
                        ? 'bg-[#1c1c1c] text-white border-l-2 border-[#FF5362] pl-2'
                        : 'text-[#737373] hover:bg-[#141414] hover:text-[#f5f5f5] border-l-2 border-transparent pl-2'
                    )}
                  >
                    <item.icon size={16} className={active ? 'text-[#FF5362]' : ''} />
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-4 py-3 border-t border-[#1f1f1f] space-y-3">
        <AIModelBadge />
        <div className="flex items-center justify-between">
          <span className="text-xs text-pointer-muted">Account</span>
          <UserMenu />
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-60 h-screen sticky top-0 shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={onMobileClose}
          />
          <aside className="relative z-50 w-60 h-full">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}
