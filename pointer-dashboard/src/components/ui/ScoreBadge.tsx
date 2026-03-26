'use client'
import { motion } from 'framer-motion'
import { getScoreColor, getScoreBgColor } from '@/lib/utils'

interface ScoreBadgeProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

const sizeClasses = {
  sm: 'text-xs px-1.5 py-0.5',
  md: 'text-sm px-2 py-1',
  lg: 'text-base px-3 py-1.5',
}

function getLabel(score: number): string {
  if (score <= 3) return 'Low'
  if (score <= 6) return 'Medium'
  if (score <= 8) return 'Good'
  return 'Great'
}

export function ScoreBadge({ score, size = 'md', showLabel = false }: ScoreBadgeProps) {
  const color = getScoreColor(score)
  const bg = getScoreBgColor(score)

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`inline-flex items-center gap-1 rounded-pill font-semibold ${sizeClasses[size]}`}
      style={{ backgroundColor: bg, color }}
    >
      <span>{score}</span>
      {showLabel && <span className="opacity-80">{getLabel(score)}</span>}
    </motion.span>
  )
}
