import './globals.css'
import { Inter } from 'next/font/google'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
export const metadata = {
  title: 'AMG AI Agent',
  description: 'Your AI agents, tools and memory in one place.',
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={sans.variable}><body>{children}</body></html>
}
