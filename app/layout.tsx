import type { Metadata, Viewport } from 'next'
import './globals.css'
import { PageTransition, SiteNav } from '@/components/site-nav'

export const metadata: Metadata = { title: 'drive.ja — Premium car rentals in Jamaica', description: 'Premium cars, transparent JMD pricing, and island-wide pickup across Jamaica.' }
export const viewport: Viewport = { themeColor: '#0b1018', width: 'device-width', initialScale: 1 }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><SiteNav /><PageTransition>{children}</PageTransition></body></html> }
