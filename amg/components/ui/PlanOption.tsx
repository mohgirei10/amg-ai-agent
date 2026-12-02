'use client'
export default function PlanOption({ title, price, detail, selected, onSelect, tag }: { title: string; price: string; detail: string; selected: boolean; onSelect: () => void; tag?: string }) {
  return <button type="button" onClick={onSelect} aria-pressed={selected} className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${selected ? 'border-red-500/60 bg-red-500/10 shadow-[0_0_24px_rgba(212,0,0,.08)]' : 'border-white/10 bg-white/[.035] hover:bg-white/[.06]'}`}>
    <span className="flex items-center gap-3"><span className={`flex h-4 w-4 items-center justify-center rounded-full border ${selected ? 'border-accent' : 'border-white/35'}`}>{selected && <span className="h-2 w-2 rounded-full bg-accent" />}</span><span><span className="block text-sm font-semibold">{title}</span><span className="block text-[10px] text-muted">{detail}</span></span></span>
    <span className="text-right">{tag && <span className="mb-1 block text-[9px] font-bold uppercase tracking-wider text-accent">{tag}</span>}<span className="text-sm font-semibold">{price}</span></span>
  </button>
}
