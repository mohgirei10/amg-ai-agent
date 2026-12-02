import Screen from '@/components/Screen'
import Toggle from '@/components/Toggle'
import Row from '@/components/Row'
export default function Security() { return <Screen title="Security" back="/settings"><Toggle label="Two-step verification" hint="Ask for a code at login"/><Row href="/forgot-password" title="Change password"/></Screen> }
