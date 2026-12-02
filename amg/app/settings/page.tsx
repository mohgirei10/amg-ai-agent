import Screen from '@/components/Screen'
import Row from '@/components/Row'
export default function Settings() { return <Screen title="Settings" sub="Make your workspace feel right." back="/profile"><Row href="/settings/appearance" title="Appearance" sub="Display and motion preferences"/><Row href="/settings/notifications" title="Notifications"/><Row href="/settings/security" title="Security and account"/></Screen> }
