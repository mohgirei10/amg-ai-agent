'use client'
import { useState } from 'react'
export default function Toggle({ label, hint, on = false }: { label: string; hint?: string; on?: boolean }) {
  const [value, setValue] = useState(on)
  return <div className="glass flex items-center justify-between rounded-panel px-5 py-4"><div><p className="text-sm font-semibold">{label}</p>{hint && <p className="mt-1 text-xs text-muted">{hint}</p>}</div><button type="button" role="switch" aria-checked={value} aria-label={label} onClick={() => setValue(!value)} className={`relative h-7 w-12 rounded-full p-1 transition ${value ? 'bg-black' : 'bg-neutral-300'}`}><span className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-5' : 'translate-x-0'}`} /></button></div>
}
