import { cn } from '@/lib/utils'

interface AIModelBadgeProps {
  model?: string
  className?: string
}

export function AIModelBadge({
  model = 'claude-sonnet-4-20250514',
  className,
}: AIModelBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-pill border border-p-border bg-p-elevated px-2 py-0.5',
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
      <span className="text-xs text-p-secondary">{model}</span>
    </span>
  )
}
