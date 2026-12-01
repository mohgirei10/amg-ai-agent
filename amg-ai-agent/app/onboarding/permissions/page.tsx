import Link from 'next/link'
import Screen from '@/components/Screen'
import Toggle from '@/components/Toggle'
import Button from '@/components/ui/Button'
export default function Permissions() {
  return <Screen title="Choose what agents can use" sub="You can change these any time in Settings." back="/onboarding"><Toggle label="Remember my preferences" hint="Saves details like your stack and tone" on/><Toggle label="Send notifications"/><Button href="/welcome" className="mt-4 w-full">Continue</Button></Screen>
}
