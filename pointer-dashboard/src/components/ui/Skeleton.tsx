import { cn } from '@/lib/utils'

interface SkeletonProps {
  variant?: 'text' | 'card' | 'chart' | 'video-card'
  className?: string
}

const shimmerBase =
  'animate-shimmer bg-gradient-to-r from-pointer-elevated via-pointer-btn to-pointer-elevated bg-[length:800px_100%]'

export function Skeleton({ variant = 'text', className }: SkeletonProps) {
  if (variant === 'text') {
    return <div className={cn(shimmerBase, 'h-4 rounded', className)} />
  }

  if (variant === 'card') {
    return (
      <div className={cn('rounded-card border border-pointer-border bg-pointer-surface p-4 space-y-3', className)}>
        <div className={cn(shimmerBase, 'h-4 rounded w-2/3')} />
        <div className={cn(shimmerBase, 'h-3 rounded w-full')} />
        <div className={cn(shimmerBase, 'h-3 rounded w-4/5')} />
        <div className={cn(shimmerBase, 'h-3 rounded w-1/2')} />
      </div>
    )
  }

  if (variant === 'chart') {
    return <div className={cn(shimmerBase, 'h-48 rounded-card', className)} />
  }

  if (variant === 'video-card') {
    return (
      <div className={cn('flex gap-3', className)}>
        <div className={cn(shimmerBase, 'w-32 h-20 rounded shrink-0')} />
        <div className="flex-1 space-y-2 pt-1">
          <div className={cn(shimmerBase, 'h-3 rounded w-full')} />
          <div className={cn(shimmerBase, 'h-3 rounded w-4/5')} />
          <div className={cn(shimmerBase, 'h-3 rounded w-1/3')} />
        </div>
      </div>
    )
  }

  return null
}
