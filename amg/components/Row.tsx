import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Card from '@/components/ui/Card'
export default function Row({ href, title, sub }: { href: string; title: string; sub?: string }) {
  return <Link href={href} className="block rounded-panel transition hover:-translate-y-0.5 focus-visible:outline-black"><Card className="flex items-center justify-between px-5 py-4"><span><span className="block text-sm font-semibold">{title}</span>{sub && <span className="mt-1 block text-xs text-muted">{sub}</span>}</span><ChevronRight size={18} className="text-muted"/></Card></Link>
}
