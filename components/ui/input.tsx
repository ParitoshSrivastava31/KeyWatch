import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

const baseStyles = 'flex h-10 w-full rounded-md border bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-colors'

const errorStyles = 'border-red-500 focus:ring-red-500'

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', error = false, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`${baseStyles} ${error ? errorStyles : 'border-zinc-700'} ${className}`}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'
