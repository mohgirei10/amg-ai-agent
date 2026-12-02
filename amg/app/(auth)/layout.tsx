import AppShell from '@/components/layout/AppShell'
export default function AuthLayout({ children }: { children: React.ReactNode }) { return <AppShell dock={false}><div className="flex min-h-[82vh] items-center"><div className="glass w-full rounded-card p-7">{children}</div></div></AppShell> }
