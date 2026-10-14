'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, CircleUserRound, Menu, Plus } from 'lucide-react'
import { useState } from 'react'

const links = [
  ['Home', '/'],
  ['Fleet', '/fleet'],
  ['About', '/about'],
  ['Testimonials', '/testimonials'],
  ['Contact', '/contact'],
]

function WheelLogo() {
  return <Link href="/" className="flex items-center gap-2.5" aria-label="drive.ja home"><span className="wheel-logo grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_24px_var(--glow)]"><span className="rim-wheel" aria-hidden="true"><span className="rim-spokes"><i/><i/><i/><i/><i/><i/></span><span className="rim-hub" /></span></span><span className="text-lg font-semibold tracking-[-0.04em]">drive<span className="text-primary">.ja</span></span></Link>
}

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  if (pathname === '/') return null

  return <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"><WheelLogo/><nav className="hidden items-center gap-7 text-sm text-muted-foreground lg:flex" aria-label="Primary navigation">{links.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? 'text-primary' : ''}>{label}</Link>)}<span className="flex items-center gap-1">Brands <ChevronDown className="size-3" /></span></nav><div className="flex items-center gap-2"><Link href="/?add=1" className="button-secondary hidden sm:flex"><Plus className="size-4" /> List a car</Link><Link href="/?account=1" className="button-secondary hidden sm:flex"><CircleUserRound className="size-4" /> Account</Link><button className="icon-button lg:hidden" aria-label="Open navigation" onClick={() => setOpen(!open)}><Menu className="size-5" /></button></div></div>{open && <nav className="mx-auto flex max-w-7xl flex-col gap-1 border-t border-border/70 px-5 py-3 lg:hidden" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm hover:bg-muted">{label}</Link>)}</nav>}</header>
}

export function PageTransition({ children }: { children: React.ReactNode }) { return <div className="page-transition">{children}</div> }
