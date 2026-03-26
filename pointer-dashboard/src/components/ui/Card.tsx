import { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  padding?: boolean
}

export function Card({ children, className, hover = false, padding = true, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-card border border-pointer-border bg-pointer-surface',
        padding && 'p-4',
        hover && [
          'transition-all duration-200 cursor-pointer',
          'hover:border-[#3a3a3a] hover:shadow-[0_0_0_1px_rgba(255,83,98,0.1)]',
        ],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
