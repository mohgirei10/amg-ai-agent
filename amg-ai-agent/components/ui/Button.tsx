import Link from 'next/link'
import type { ReactNode, ButtonHTMLAttributes } from 'react'
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; href?: string; tone?: 'dark' | 'light' | 'outline' }
export default function Button({ children, href, tone = 'dark', className = '', ...props }: Props) {
  const styles = tone === 'dark' ? 'bg-black text-white hover:bg-neutral-800' : tone === 'outline' ? 'border border-black/15 bg-white/40 text-black hover:bg-white/80' : 'bg-white text-black hover:bg-neutral-100'
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition ${styles} ${className}`
  return href ? <Link href={href} className={classes}>{children}</Link> : <button className={classes} {...props}>{children}</button>
}
