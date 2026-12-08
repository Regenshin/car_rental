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
const brands = ['Toyota', 'BMW', 'Mercedes-Benz', 'Range Rover', 'Ford']
const brandHref = (brand: string) => `/?brand=${encodeURIComponent(brand)}#fleet`

function WheelLogo() {
  return <Link href="/" className="flex items-center gap-2.5" aria-label="drive.ja home"><span className="wheel-logo grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_24px_var(--glow)]"><span className="rim-wheel" aria-hidden="true"><span className="rim-spokes"><i/><i/><i/><i/><i/><i/></span><span className="rim-hub" /></span></span><span className="text-lg font-semibold tracking-[-0.04em]">drive<span className="text-primary">.ja</span></span></Link>
}

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [brandsOpen, setBrandsOpen] = useState(false)
  if (pathname === '/') return null

  return <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"><WheelLogo/><nav className="hidden items-center gap-7 text-sm text-muted-foreground lg:flex" aria-label="Primary navigation">{links.map(([label, href]) => <Link key={href} href={href} className={pathname === href ? 'text-primary' : ''}>{label}</Link>)}<div className="group relative"><button type="button" aria-haspopup="true" aria-expanded={brandsOpen} onClick={() => setBrandsOpen(!brandsOpen)} className="flex cursor-pointer items-center gap-1">Brands <ChevronDown className="size-3" /></button><div className={`invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${brandsOpen ? 'visible opacity-100' : ''}`}><ul className="min-w-48 rounded-lg border border-border bg-background p-2 shadow-xl">{brands.map(brand => <li key={brand}><Link href={brandHref(brand)} onClick={() => setBrandsOpen(false)} className="block rounded-md px-3 py-2 text-sm hover:bg-muted hover:text-primary">{brand}</Link></li>)}</ul></div></div></nav><div className="flex items-center gap-2"><Link href="/?add=1" className="button-secondary hidden sm:flex"><Plus className="size-4" /> List a car</Link><Link href="/?account=1" className="button-secondary hidden sm:flex"><CircleUserRound className="size-4" /> Account</Link><button className="icon-button lg:hidden" aria-label="Open navigation" onClick={() => setOpen(!open)}><Menu className="size-5" /></button></div></div>{open && <nav className="mx-auto flex max-w-7xl flex-col gap-1 border-t border-border/70 px-5 py-3 lg:hidden" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm hover:bg-muted">{label}</Link>)}<details className="rounded-xl px-3 py-2"><summary className="cursor-pointer py-1 text-sm">Browse by brand</summary>{brands.map(brand => <Link key={brand} href={brandHref(brand)} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted">{brand}</Link>)}</details><Link href="/?add=1" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm hover:bg-muted">List a car</Link><Link href="/?account=1" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm hover:bg-muted">Account</Link></nav>}</header>
}

export function PageTransition({ children }: { children: React.ReactNode }) { return <div className="page-transition">{children}</div> }
