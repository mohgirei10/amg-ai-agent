'use client'
export default function PlanOption({ title, price, detail, selected, onSelect, tag }: { title: string; price: string; detail: string; selected: boolean; onSelect: () => void; tag?: string }) {
  return <button type="button" onClick={onSelect} aria-pressed={selected} className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${selected ? 'border-black bg-white shadow-soft' : 'border-black/10 bg-white/35'}`}>
    <span className="flex items-center gap-3"><span className={`h-4 w-4 rounded-full border flex items-center justify-center ${selected ? 'border-black' : 'border-black/35'}`}>{selected && <span className="h-2 w-2 rounded-full bg-black" />}</span><span><span className="block text-sm font-semibold">{title}</span><span className="block text-[10px] text-muted">{detail}</span></span></span>
    <span className="text-right">{tag && <span className="mb-1 block text-[9px] font-bold uppercase tracking-wider">{tag}</span>}<span className="text-sm font-semibold">{price}</span></span>
  </button>
}
