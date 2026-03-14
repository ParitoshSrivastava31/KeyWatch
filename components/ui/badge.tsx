import { HTMLAttributes } from 'react'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'free' | 'enthusiast' | 'collector' | 'ic' | 'gb' | 'shipping' | 'delivered' | 'closed' | 'default'
}

const variants = {
  free: 'bg-zinc-800 text-zinc-400 border-zinc-700',
  enthusiast: 'bg-indigo-900/50 text-indigo-300 border-indigo-700',
  collector: 'bg-amber-900/50 text-amber-300 border-amber-700',
  ic: 'bg-blue-900/50 text-blue-300 border-blue-700',
  gb: 'bg-purple-900/50 text-purple-300 border-purple-700',
  shipping: 'bg-yellow-900/50 text-yellow-300 border-yellow-700',
  delivered: 'bg-green-900/50 text-green-300 border-green-700',
  closed: 'bg-zinc-800 text-zinc-500 border-zinc-700',
  default: 'bg-zinc-800 text-zinc-300 border-zinc-700',
}

export function Badge({ className = '', variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
