import Screen from '@/components/Screen'
import Toggle from '@/components/Toggle'
export default function Notifications() { return <Screen title="Notifications" back="/settings"><Toggle label="Agent replies" on/><Toggle label="Product updates"/></Screen> }
