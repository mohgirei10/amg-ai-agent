import Screen from '@/components/Screen'
import Row from '@/components/Row'
import { tools } from '@/lib/data'
export default function Tools() {
  return <Screen title="Tools" back="/explore">{tools.map((t) => <Row key={t.id} href={`/tools/${t.id}`} title={t.name} sub={t.blurb} />)}</Screen>
}
