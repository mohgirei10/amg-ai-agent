'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { House, Compass, Bot, UserRound } from 'lucide-react'
const items = [{ href: '/home', label: 'Home', Icon: House }, { href: '/explore', label: 'Explore', Icon: Compass }, { href: '/agents', label: 'Agents', Icon: Bot }, { href: '/profile', label: 'Profile', Icon: UserRound }]
export default function Dock() {
  const path = usePathname()
  return <nav aria-label="Main navigation" className="glass fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full p-2 shadow-lift">
    {items.map(({ href, label, Icon }) => <Link key={href} href={href} aria-label={label} aria-current={path.startsWith(href) ? 'page' : undefined} className={`flex h-11 w-11 items-center justify-center rounded-full transition ${path.startsWith(href) ? 'bg-accent text-white shadow-[0_6px_18px_rgba(212,0,0,.3)]' : 'text-silver hover:bg-white/10 hover:text-white'}`}><Icon size={19} strokeWidth={1.8} /></Link>)}
  </nav>
}
