'use client'

import { useState, useEffect, useRef } from 'react'
import { LogOut } from 'lucide-react'
import { useUser, useSignOut } from '@/hooks/useAuth'
import { PointerButton } from '@/components/ui/PointerButton'

function getInitials(email: string): string {
  const name = email.split('@')[0]
  return name.slice(0, 2).toUpperCase()
}

export function UserMenu() {
  const { user } = useUser()
  const signOut = useSignOut()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (!user) return null

  const email = user.email ?? ''
  const initials = getInitials(email)

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5362]/20 text-xs font-semibold text-[#FF5362] transition-colors hover:bg-[#FF5362]/30"
      >
        {initials}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 rounded-card border border-[#2a2a2a] bg-[#1c1c1c] shadow-xl z-50">
          <div className="px-3 py-2">
            <p className="text-xs text-pointer-muted truncate">{email}</p>
          </div>
          <div className="h-px bg-[#2a2a2a]" />
          <div className="p-1.5">
            <PointerButton
              variant="ghost"
              size="sm"
              onClick={() => {
                setOpen(false)
                signOut()
              }}
              className="w-full justify-start"
            >
              <LogOut size={14} />
              Uitloggen
            </PointerButton>
          </div>
        </div>
      )}
    </div>
  )
}
