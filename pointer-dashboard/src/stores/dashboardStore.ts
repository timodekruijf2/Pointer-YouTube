import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface DashboardState {
  activeProjectId: string | null
  setActiveProject: (id: string | null) => void
  sidebarCollapsed: boolean
  toggleSidebar: () => void
  youtubeConnected: boolean
  setYoutubeConnected: (v: boolean) => void
}

// Separate persisted slice (activeProjectId only)
interface PersistedSlice {
  activeProjectId: string | null
  setActiveProject: (id: string | null) => void
}

const usePersistedStore = create<PersistedSlice>()(
  persist(
    (set) => ({
      activeProjectId: null,
      setActiveProject: (id) => set({ activeProjectId: id }),
    }),
    { name: 'pointer-active-project' }
  )
)

interface TransientState {
  sidebarCollapsed: boolean
  toggleSidebar: () => void
  youtubeConnected: boolean
  setYoutubeConnected: (v: boolean) => void
}

const useTransientStore = create<TransientState>()((set) => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  youtubeConnected: false,
  setYoutubeConnected: (v) => set({ youtubeConnected: v }),
}))

// Unified hook that merges both stores
export function useDashboardStore(): DashboardState {
  const { activeProjectId, setActiveProject } = usePersistedStore()
  const { sidebarCollapsed, toggleSidebar, youtubeConnected, setYoutubeConnected } =
    useTransientStore()

  return {
    activeProjectId,
    setActiveProject,
    sidebarCollapsed,
    toggleSidebar,
    youtubeConnected,
    setYoutubeConnected,
  }
}
