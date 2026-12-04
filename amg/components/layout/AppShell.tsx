import type { ReactNode } from 'react'
import Dock from '@/components/ui/Dock'
export default function AppShell({ children, dock = true }: { children: ReactNode; dock?: boolean }) {
  return <div className="mx-auto min-h-screen w-full max-w-[480px] overflow-hidden bg-white/20 px-4 pb-28 pt-5 sm:px-6">{children}{dock && <Dock />}</div>
}
