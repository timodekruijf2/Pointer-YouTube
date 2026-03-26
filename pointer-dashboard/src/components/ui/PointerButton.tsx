'use client'
import { ButtonHTMLAttributes, forwardRef } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PointerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const variantClasses: Record<NonNullable<PointerButtonProps['variant']>, string> = {
  primary:
    'bg-[#FF5362] text-white hover:brightness-110 border-transparent',
  secondary:
    'bg-[#242424] text-pointer-primary hover:bg-[#2e2e2e] border-transparent',
  ghost:
    'bg-transparent text-pointer-primary hover:bg-pointer-surface border-transparent',
  danger:
    'bg-[rgba(239,68,68,0.10)] text-[#ef4444] hover:bg-[rgba(239,68,68,0.20)] border border-[rgba(239,68,68,0.30)]',
}

const sizeClasses: Record<NonNullable<PointerButtonProps['size']>, string> = {
  sm: 'h-7 px-3 text-xs gap-1.5',
  md: 'h-9 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-base gap-2',
}

export const PointerButton = forwardRef<HTMLButtonElement, PointerButtonProps>(
  ({ variant = 'secondary', size = 'md', loading, disabled, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center rounded-btn font-medium transition-all',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {loading && <Loader2 className="animate-spin shrink-0" size={14} />}
        {children}
      </button>
    )
  }
)

PointerButton.displayName = 'PointerButton'
