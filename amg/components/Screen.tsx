import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
export default function Screen({ title, sub, back, children }: { title: string; sub?: string; back?: string; children?: React.ReactNode }) {
  return <AppShell><header className="mb-7">{back && <Link href={back} aria-label="Go back" className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full glass"><ChevronLeft size={20}/></Link>}<h1 className="text-3xl font-semibold tracking-tight">{title}</h1>{sub && <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{sub}</p>}</header><div className="space-y-3">{children}</div></AppShell>
}
