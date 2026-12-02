import Link from 'next/link'
import type { ReactNode, ButtonHTMLAttributes } from 'react'
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; href?: string; tone?: 'dark' | 'light' | 'outline' }
export default function Button({ children, href, tone = 'dark', className = '', ...props }: Props) {
  const styles = tone === 'dark' ? 'bg-accent text-white hover:bg-red-700 shadow-[0_8px_24px_rgba(212,0,0,.2)]' : tone === 'outline' ? 'border border-white/15 bg-white/5 text-white hover:bg-white/10' : 'bg-white text-black hover:bg-neutral-200'
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition ${styles} ${className}`
  return href ? <Link href={href} className={classes}>{children}</Link> : <button className={classes} {...props}>{children}</button>
}
