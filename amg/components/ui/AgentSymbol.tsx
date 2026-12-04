import { PenTool, Terminal, Radar, Briefcase, GraduationCap } from 'lucide-react'

const icons = {
  PenTool,
  Terminal,
  Radar,
  Briefcase,
  GraduationCap,
}

export default function AgentSymbol({
  agent,
  size = 'md',
}: {
  agent: {
    iconName?: 'PenTool' | 'Terminal' | 'Radar' | 'Briefcase' | 'GraduationCap'
    accentHex?: string
    initials: string
    name: string
  }
  size?: 'sm' | 'md' | 'lg'
}) {
  const Icon = (agent.iconName && icons[agent.iconName]) || Terminal
  const isCrimson = (agent.accentHex ?? '#D40000') === '#D40000'

  const containerDims =
    size === 'lg'
      ? 'h-20 w-20 rounded-2xl'
      : size === 'md'
        ? 'h-12 w-12 rounded-xl'
        : 'h-9 w-9 rounded-lg'

  const iconSize = size === 'lg' ? 30 : size === 'md' ? 20 : 16

  return (
    <div
      aria-label={`${agent.name} emblem`}
      className={`relative flex shrink-0 items-center justify-center border transition-all duration-300 ${containerDims} ${
        isCrimson
          ? 'border-accent/45 bg-gradient-to-br from-accent/25 via-[#1B1D1D] to-[#090A0A] text-white shadow-[0_0_24px_rgba(212,0,0,0.22)]'
          : 'border-silver/30 bg-gradient-to-br from-silver/20 via-[#1B1D1D] to-[#090A0A] text-silver shadow-[0_0_20px_rgba(185,188,194,0.12)]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-1 rounded-[inherit] border ${
          isCrimson ? 'border-accent/20' : 'border-white/10'
        }`}
      />
      <Icon size={iconSize} strokeWidth={1.85} className="relative z-10" />
      <span
        aria-hidden="true"
        className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-obsidian ${
          isCrimson ? 'bg-accent' : 'bg-silver'
        }`}
      />
    </div>
  )
}
