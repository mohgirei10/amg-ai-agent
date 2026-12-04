import type { ReactNode } from 'react'
export default function Badge({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide ${dark ? 'bg-white/10 text-white' : 'border border-white/10 bg-white/[.06] text-silver'}`}>{children}</span>
}
