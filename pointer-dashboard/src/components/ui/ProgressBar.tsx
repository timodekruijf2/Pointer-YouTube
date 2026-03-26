'use client'
import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  color?: string
  showLabel?: boolean
  size?: 'sm' | 'md'
  className?: string
}

const trackHeight = {
  sm: 'h-1',
  md: 'h-2',
}

export function ProgressBar({
  value,
  color = '#FF5362',
  showLabel = false,
  size = 'md',
  className,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn('flex-1 rounded-pill bg-pointer-border overflow-hidden', trackHeight[size])}>
        <div
          className="h-full rounded-pill transition-all duration-500 ease-out"
          style={{ width: `${clamped}%`, backgroundColor: color }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-pointer-secondary tabular-nums w-8 text-right">
          {clamped.toFixed(0)}%
        </span>
      )}
    </div>
  )
}
