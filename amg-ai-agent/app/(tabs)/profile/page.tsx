import Screen from '@/components/Screen'
import Row from '@/components/Row'
import Avatar from '@/components/ui/Avatar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
export default function Profile() {
  return <Screen title="Your profile" sub="Your space, your preferences.">
    <Card className="flex items-center gap-4 p-5"><Avatar initials="MG" size="lg"/><div><p className="font-semibold">AMG Member</p><p className="mt-1 text-xs text-muted">Personal workspace</p><p className="mt-2 text-[10px] text-muted">Free plan</p></div></Card>
    <Button href="/upgrade" className="w-full">Explore AMG Pro</Button>
    <Row href="/memory" title="Memory" sub="What your agents remember"/>
    <Row href="/history" title="Chat history"/>
    <Row href="/settings" title="Settings & preferences"/>
    <Row href="/welcome" title="Log out"/>
  </Screen>
}
