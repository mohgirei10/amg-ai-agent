export default function StatPair({ chats, memories }: { chats: string; memories: string }) {
  return <div className="flex items-center gap-8 text-center">
    <div><p className="text-xl font-semibold tabular-nums">{chats}</p><p className="mt-0.5 text-[10px] text-white/50">Chats</p></div>
    <div><p className="text-xl font-semibold tabular-nums">{memories}</p><p className="mt-0.5 text-[10px] text-white/50">Memories</p></div>
  </div>
}
