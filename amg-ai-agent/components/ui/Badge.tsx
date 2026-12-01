import type { ReactNode } from 'react'
export default function Badge({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide ${dark ? 'bg-white/15 text-white' : 'bg-black/[.06] text-ink'}`}>{children}</span>
}
