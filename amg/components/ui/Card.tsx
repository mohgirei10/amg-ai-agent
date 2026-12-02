import type { HTMLAttributes, ReactNode } from 'react'
type Props = HTMLAttributes<HTMLDivElement> & { children: ReactNode; dark?: boolean; className?: string }
export default function Card({ children, dark = false, className = '', ...props }: Props) {
  return <section className={`${dark ? 'dark-glass text-white' : 'glass text-ink'} rounded-card ${className}`} {...props}>{children}</section>
}
