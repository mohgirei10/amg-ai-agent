export default function Avatar({ initials, size = 'lg' }: { initials: string; size?: 'sm' | 'md' | 'lg' }) {
  const dimensions = size === 'lg' ? 'h-24 w-24 text-2xl' : size === 'md' ? 'h-14 w-14 text-base' : 'h-10 w-10 text-xs'
  return <div aria-label={`${initials} avatar`} className={`chrome-art flex ${dimensions} items-center justify-center rounded-full border-[3px] border-white/80 font-semibold tracking-tight text-neutral-700 shadow-lg ring-1 ring-black/10`}>{initials}</div>
}
