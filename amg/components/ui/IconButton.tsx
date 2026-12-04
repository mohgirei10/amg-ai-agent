import type { ButtonHTMLAttributes, ReactNode } from 'react'
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { label: string; children: ReactNode; variant?: 'glass' | 'dark' | 'plain' }
export default function IconButton({ label, children, variant = 'glass', className = '', ...props }: Props) {
  const style = variant === 'dark' ? 'bg-black text-white' : variant === 'plain' ? 'text-ink hover:bg-black/5' : 'glass text-ink'
  return <button type="button" aria-label={label} title={label} className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition ${style} ${className}`} {...props}>{children}</button>
}
