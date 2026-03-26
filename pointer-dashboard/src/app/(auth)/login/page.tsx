'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { PointerButton } from '@/components/ui/PointerButton'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const supabase = createClient()
      const redirectTo = `${window.location.origin}/auth/callback`

      const { error: authError } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: redirectTo },
      })

      if (authError) throw authError
      setSent(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Er ging iets mis. Probeer het opnieuw.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-sm rounded-card border border-[#2a2a2a] bg-[#141414] p-8"
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-bold tracking-[0.25em] text-xl text-white">
            POINTER
          </h1>
          <div className="w-8 h-0.5 bg-[#FF5362] mt-1 mb-1" />
          <p className="text-xs text-pointer-secondary mt-1">
            Content Strategie Dashboard
          </p>
        </div>

        {sent ? (
          /* Success state */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center py-4"
          >
            <div className="w-16 h-16 rounded-full bg-[#FF5362]/10 flex items-center justify-center mb-4">
              <Mail size={40} className="text-[#FF5362]" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2">
              Check je inbox
            </h2>
            <p className="text-sm text-pointer-muted">
              Je ontvangt een inloglink op{' '}
              <span className="text-pointer-secondary">{email}</span>
            </p>
          </motion.div>
        ) : (
          /* Login form */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs text-pointer-secondary mb-1"
              >
                E-mailadres
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="naam@kro-ncrv.nl"
                className="w-full rounded-btn border border-[#2a2a2a] bg-[#1c1c1c] px-3 py-2 text-sm text-pointer-primary placeholder:text-pointer-muted outline-none transition-all focus:border-[#FF5362] focus:ring-1 focus:ring-[#FF5362]/30"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}

            <PointerButton
              type="submit"
              variant="primary"
              loading={loading}
              className="w-full mt-3"
            >
              Inloggen via e-mail
            </PointerButton>
          </form>
        )}
      </motion.div>
    </div>
  )
}
