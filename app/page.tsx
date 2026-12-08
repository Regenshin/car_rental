'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client'
import { ArrowRight, CalendarDays, Check, ChevronDown, CircleUserRound, Gauge, Menu, Plus, Search, ShieldCheck, Star, Users, X } from 'lucide-react'

type Car = { id: string; brand: string; model: string; year: number; category: string; seats: number; transmission: string; fuel: string; price_per_day_jmd: number; image_url: string; featured: boolean }
const demoCars: Car[] = [
  { id: 'demo-prado', brand: 'Toyota', model: 'Land Cruiser Prado', year: 2024, category: 'SUV', seats: 7, transmission: 'Automatic', fuel: 'Diesel', price_per_day_jmd: 22000, image_url: 'https://images.unsplash.com/photo-1629429408209-1f912961dbd8?auto=format&fit=crop&w=1200&q=85', featured: true },
  { id: 'demo-bmw-x5', brand: 'BMW', model: 'X5 M Sport', year: 2024, category: 'Luxury SUV', seats: 5, transmission: 'Automatic', fuel: 'Petrol', price_per_day_jmd: 26000, image_url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85', featured: true },
  { id: 'demo-mercedes-c-class', brand: 'Mercedes-Benz', model: 'C-Class AMG', year: 2023, category: 'Luxury Sedan', seats: 5, transmission: 'Automatic', fuel: 'Petrol', price_per_day_jmd: 24000, image_url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85', featured: false },
  { id: 'demo-range-rover-velar', brand: 'Range Rover', model: 'Velar', year: 2023, category: 'Luxury SUV', seats: 5, transmission: 'Automatic', fuel: 'Petrol', price_per_day_jmd: 28000, image_url: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85', featured: false },
  { id: 'demo-rav4', brand: 'Toyota', model: 'RAV4 Hybrid', year: 2024, category: 'Crossover', seats: 5, transmission: 'Automatic', fuel: 'Hybrid', price_per_day_jmd: 18000, image_url: 'https://images.unsplash.com/photo-1568844293986-ca9c1a0d4c4c?auto=format&fit=crop&w=1200&q=85', featured: false },
  { id: 'demo-ranger', brand: 'Ford', model: 'Ranger Wildtrak', year: 2023, category: 'Pickup', seats: 5, transmission: 'Automatic', fuel: 'Diesel', price_per_day_jmd: 19000, image_url: 'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1200&q=85', featured: false },
]
const locations: Record<string, string[]> = { Kingston: ['Kingston','Half Way Tree','New Kingston','Port Royal'], SaintAndrew: ['Papine','Mona','Constant Spring','Cross Roads'], SaintThomas: ['Morant Bay','Yallahs','Golden Grove','Port Morant'], Portland: ['Port Antonio','Buff Bay','Hope Bay','Manchioneal'], SaintMary: ['Port Maria','Annotto Bay','Highgate','Gayle'], SaintAnn: ['Ocho Rios','Brown’s Town','St Ann’s Bay','Discovery Bay'], Trelawny: ['Falmouth','Duncans','Wakefield','Clarks Town'], SaintJames: ['Montego Bay','Sandy Bay','Hopewell','Cambridge'], Hanover: ['Lucea','Green Island','Sandy Bay','Hopewell'], Westmoreland: ['Savanna-la-Mar','Negril','Bluefields','Little London'], SaintElizabeth: ['Black River','Santa Cruz','Nain','Malvern'], Manchester: ['Mandeville','Christiana','Porus','Williamsfield'], Clarendon: ['May Pen','Spaldings','Chapelton','Frankfield'], SaintCatherine: ['Spanish Town','Portmore','Old Harbour','Linstead'] }
const money = new Intl.NumberFormat('en-JM', { style: 'currency', currency: 'JMD', maximumFractionDigits: 0 })

function Logo() { return <a href="#top" className="flex items-center gap-2.5" aria-label="Drive JA home"><span className="wheel-logo grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_24px_var(--glow)]"><span className="rim-wheel" aria-hidden="true"><span className="rim-spokes"><i/><i/><i/><i/><i/><i/></span><span className="rim-hub" /></span></span><span className="text-lg font-semibold tracking-[-0.04em]">drive<span className="text-primary">.ja</span></span></a> }
function AuthModal({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [message, setMessage] = useState('')
  const supabase = isSupabaseConfigured() ? createClient() : null
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!supabase) {
      setMessage('Sign-in is unavailable in demo mode. Configure Supabase to enable accounts.')
      return
    }

    const d = Object.fromEntries(new FormData(e.currentTarget))
    let error
    if (mode === 'signup') {
      ({ error } = await supabase.auth.signUp({
        email: String(d.email),
        password: String(d.password),
        options: {
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
            `${window.location.origin}/auth/callback`,
          data: { full_name: d.name, phone: d.phone },
        },
      }))
    } else {
      ({ error } = await supabase.auth.signInWithPassword({
        email: String(d.email),
        password: String(d.password),
      }))
    }
    setMessage(
      error
        ? 'Check your details and try again.'
        : mode === 'signup'
          ? 'Check your email to confirm your account.'
          : 'Welcome back.',
    )
    if (!error && mode === 'login') onClose()
  }
  const google = () => {
    if (!supabase) {
      setMessage('Sign-in is unavailable in demo mode. Configure Supabase to enable accounts.')
      return
    }

    void supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo:
          process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
          `${window.location.origin}/auth/callback`,
      },
    })
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl border border-border bg-card p-7 shadow-2xl">
        <button onClick={onClose} className="icon-button absolute right-5 top-5" aria-label="Close">
          <X className="size-4" />
        </button>
        <p className="eyebrow">{mode === 'login' ? 'Welcome back' : 'Create account'}</p>
        <h2 className="mt-2 text-3xl font-semibold">
          {mode === 'login' ? 'Ready to drive?' : 'Join the fleet.'}
        </h2>
        {!supabase && (
          <p className="mt-4 rounded-xl bg-muted/50 p-3 text-sm text-muted-foreground">
            Demo mode: accounts are unavailable until Supabase is configured.
          </p>
        )}
        <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
          {mode === 'signup' && <input className="field" name="name" required placeholder="Full name" />}
          <input className="field" name="email" required type="email" placeholder="Email address" />
          <input className="field" name="password" required minLength={6} type="password" placeholder="Password" />
          {mode === 'signup' && <input className="field" name="phone" required type="tel" placeholder="Jamaican phone number" />}
          <button className="button-primary" type="submit">
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>
        <button onClick={google} className="button-secondary mt-3 w-full">
          Continue with Google
        </button>
        {message && <p className="mt-4 text-center text-sm text-primary">{message}</p>}
        <button
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          className="mt-5 w-full text-sm text-muted-foreground hover:text-primary"
        >
          {mode === 'login' ? 'Need an account? Sign up' : 'Already registered? Sign in'}
        </button>
      </div>
    </div>
  )
}
function CarCard({ car, onRent }: { car: Car; onRent: (car:Car)=>void }) { return <article className="car-card overflow-hidden rounded-3xl border border-border bg-card"><div className="relative aspect-[1.45] overflow-hidden"><img src={car.image_url} alt={`${car.brand} ${car.model}`} className="size-full object-cover transition duration-500 hover:scale-105"/><div className="absolute inset-x-4 bottom-4 flex justify-between"><span className="rounded-full bg-black/65 px-3 py-1 text-xs backdrop-blur">{car.category}</span><span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{money.format(car.price_per_day_jmd)} / day</span></div></div><div className="p-5"><div className="flex items-start justify-between"><div><p className="text-xs uppercase tracking-[.16em] text-primary">{car.brand}</p><h3 className="mt-1 text-xl font-semibold">{car.model}</h3></div><span className="text-sm text-muted-foreground">{car.year}</span></div><div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground"><span><Users className="mr-1 inline size-3"/>{car.seats} seats</span><span><Gauge className="mr-1 inline size-3"/>{car.transmission}</span><span>{car.fuel}</span></div><button onClick={()=>onRent(car)} className="button-primary mt-5 w-full">Rent this car <ArrowRight className="size-4"/></button></div></article> }
function BookingModal({ car, onClose, onAuth }: { car: Car; onClose: () => void; onAuth: () => void }) {
  const [days, setDays] = useState(3)
  const [parish, setParish] = useState('Kingston')
  const [town, setTown] = useState('Kingston')
  const [accepted, setAccepted] = useState(false)
  const [done, setDone] = useState(false)
  const [isDemoBooking, setIsDemoBooking] = useState(false)
  const [message, setMessage] = useState('')
  const total = days * car.price_per_day_jmd

  const checkout = async () => {
    if (!isSupabaseConfigured()) {
      setIsDemoBooking(true)
      setDone(true)
      return
    }

    const supabase = createClient()
    const { data } = await supabase.auth.getUser()
    if (!data.user) {
      onAuth()
      return
    }

    const { error } = await supabase.from('rentals').insert({
      user_id: data.user.id,
      car_id: car.id,
      days,
      total_jmd: total,
      parish,
      town,
      agreement_accepted: true,
    })
    if (error) {
      setMessage('We could not save this reservation. Please try again.')
      return
    }
    setDone(true)
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-xl rounded-3xl border border-border bg-card p-7 shadow-2xl">
        <button onClick={onClose} className="icon-button absolute right-5 top-5" aria-label="Close">
          <X className="size-4" />
        </button>
        {done ? (
          <div className="py-10 text-center">
            <div className="mx-auto grid size-16 place-items-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-8" />
            </div>
            <p className="eyebrow mt-6 justify-center">
              {isDemoBooking ? 'Demo booking' : 'Rental complete'}
            </p>
            <h2 className="mt-2 text-3xl font-semibold">
              {isDemoBooking ? 'Booking preview complete.' : 'Your ride is reserved.'}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {isDemoBooking
                ? `This is a demo only. ${car.brand} ${car.model} was not reserved and no booking was saved.`
                : `${car.brand} ${car.model} will be ready in ${town}, ${parish}. Payment is simulated for now.`}
            </p>
            <button onClick={onClose} className="button-primary mt-7 w-full">
              Back to cars
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow">Reserve your ride</p>
            {!isSupabaseConfigured() && (
              <p className="mt-3 rounded-xl bg-muted/50 p-3 text-sm text-muted-foreground">
                Demo mode: you can preview the booking flow, but reservations are not saved.
              </p>
            )}
            <div className="mt-5 flex gap-4">
              <img src={car.image_url} alt="" className="size-24 rounded-2xl object-cover" />
              <div>
                <h2 className="text-2xl font-semibold">{car.brand} {car.model}</h2>
                <p className="mt-1 text-primary">{money.format(car.price_per_day_jmd)} / day</p>
              </div>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="text-sm">
                Days
                <input className="field mt-2" type="number" min="1" max="90" value={days} onChange={e => setDays(Number(e.target.value))} />
              </label>
              <label className="text-sm">
                Parish
                <select className="field mt-2" value={parish} onChange={e => { setParish(e.target.value); setTown(locations[e.target.value][0]) }}>
                  {Object.keys(locations).map(p => <option key={p}>{p}</option>)}
                </select>
              </label>
              <label className="text-sm sm:col-span-2">
                Pickup town
                <select className="field mt-2" value={town} onChange={e => setTown(e.target.value)}>
                  {locations[parish].map(t => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>
            <div className="mt-6 rounded-2xl bg-muted/50 p-4">
              <div className="flex justify-between text-sm">
                <span>{money.format(car.price_per_day_jmd)} × {days} days</span>
                <strong>{money.format(total)}</strong>
              </div>
            </div>
            <label className="mt-5 flex gap-3 text-sm text-muted-foreground">
              <input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} className="mt-1 accent-primary" />
              <span>I agree to return the vehicle in the same condition. Any damages will incur an additional charge.</span>
            </label>
            {message && <p role="alert" className="mt-4 text-sm text-destructive">{message}</p>}
            <button disabled={!accepted} onClick={checkout} className="button-primary mt-6 w-full">
              {isSupabaseConfigured() ? 'Continue to simulated payment' : 'Preview demo booking'}
              <ArrowRight className="size-4" />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
function AddCarModal({ onClose, onAuth }: { onClose: () => void; onAuth: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  const [message, setMessage] = useState('')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!isSupabaseConfigured()) {
      setMessage('Vehicle submissions are unavailable in demo mode. Configure Supabase to enable submissions.')
      return
    }

    const supabase = createClient()
    const { data } = await supabase.auth.getUser()
    if (!data.user) {
      onAuth()
      return
    }

    const d = Object.fromEntries(new FormData(e.currentTarget))
    const { error } = await supabase.from('car_submissions').insert({
      user_id: data.user.id,
      brand: d.brand,
      model: d.model,
      year: Number(d.year),
      category: d.category,
      seats: Number(d.seats),
      transmission: d.transmission,
      fuel: d.fuel,
      price_per_day_jmd: Number(d.price),
      image_url: d.image_url,
      parish: d.parish,
      town: d.town,
    })
    if (error) {
      setMessage('We could not submit this vehicle. Please try again.')
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-7 shadow-2xl">
        <button onClick={onClose} className="icon-button absolute right-5 top-5" aria-label="Close">
          <X className="size-4" />
        </button>
        {submitted ? (
          <div className="py-10 text-center">
            <ShieldCheck className="mx-auto size-14 text-primary" />
            <h2 className="mt-5 text-3xl font-semibold">Submission received</h2>
            <p className="mt-3 text-muted-foreground">
              Our verification team will review your vehicle before it appears in the fleet.
            </p>
            <button onClick={onClose} className="button-primary mt-7">Done</button>
          </div>
        ) : (
          <>
            <p className="eyebrow">List your vehicle</p>
            <h2 className="mt-2 text-3xl font-semibold">Add a car for rent.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Every submission is manually verified before approval.
            </p>
            {!isSupabaseConfigured() && (
              <p className="mt-3 rounded-xl bg-muted/50 p-3 text-sm text-muted-foreground">
                Demo mode: vehicle submissions require a configured Supabase project.
              </p>
            )}
            <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <input className="field" name="brand" required placeholder="Brand" />
              <input className="field" name="model" required placeholder="Model" />
              <input className="field" name="year" required type="number" min="2000" placeholder="Year" />
              <input className="field" name="category" required placeholder="Category" />
              <input className="field" name="seats" required type="number" min="2" max="12" placeholder="Seats" />
              <select className="field" name="transmission"><option>Automatic</option><option>Manual</option></select>
              <select className="field" name="fuel"><option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option></select>
              <input className="field" name="price" required type="number" min="1" placeholder="Price per day (JMD)" />
              <input className="field sm:col-span-2" name="image_url" type="url" placeholder="Vehicle image URL" />
              <select className="field" name="parish"><option>Kingston</option>{Object.keys(locations).slice(1).map(p => <option key={p}>{p}</option>)}</select>
              <input className="field" name="town" required placeholder="Pickup town" />
              <div className="sm:col-span-2 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground">
                <ShieldCheck className="mr-2 inline size-4 text-primary" />
                Verification includes ownership details, vehicle condition, valid registration and insurance review.
              </div>
              {message && <p role="alert" className="sm:col-span-2 text-sm text-destructive">{message}</p>}
              <button className="button-primary sm:col-span-2" type="submit">
                Submit for verification <ArrowRight className="size-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default function Home() {
  const [cars, setCars] = useState<Car[]>([])
  const [brand, setBrand] = useState('All brands')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Car | null>(null)
  const [auth, setAuth] = useState(false)
  const [addCar, setAddCar] = useState(false)
  const [menu, setMenu] = useState(false)
  const [brandsOpen, setBrandsOpen] = useState(false)
  const demoMode = !isSupabaseConfigured()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const requestedBrand = params.get('brand')
    const action = params.get('add') === '1' ? 'add' : params.get('account') === '1' ? 'account' : null
    let handledQuery = false

    if (requestedBrand) {
      setBrand(requestedBrand)
      handledQuery = true
    }
    if (action === 'add') {
      setAddCar(true)
      handledQuery = true
    } else if (action === 'account') {
      setAuth(true)
      handledQuery = true
    }

    if (handledQuery) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`)
    }
  }, [])

  useEffect(() => {
    if (demoMode) {
      setCars(demoCars)
      return
    }

    let active = true
    void createClient()
      .from('cars')
      .select('*')
      .order('featured', { ascending: false })
      .then((result: { data: Car[] | null; error: { message: string } | null }) => {
        if (!active) return
        if (result.error) {
          console.error('Failed to load the car fleet from Supabase.', result.error)
          return
        }
        setCars(result.data ?? [])
      })
      .catch((error: unknown) => {
        if (!active) return
        console.error('Failed to load the car fleet from Supabase.', error)
      })

    return () => {
      active = false
    }
  }, [demoMode])

  const brands = useMemo(
    () => ['All brands', ...Array.from(new Set(cars.map(car => car.brand)))],
    [cars],
  )
  const filtered = cars.filter(
    car =>
      (brand === 'All brands' || car.brand === brand) &&
      `${car.brand} ${car.model}`.toLowerCase().includes(query.toLowerCase()),
  )
  const featured = cars.filter(car => car.featured)

  return (
    <div id="top" className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground lg:flex">
            <Link href="/fleet" prefetch>Fleet</Link>
            <Link href="/about" prefetch>About</Link>
            <Link href="/testimonials" prefetch>Testimonials</Link>
            <Link href="/contact" prefetch>Contact</Link>
            <Link href="/locations" prefetch>Locations</Link>
            <Link href="/guide" prefetch>Guide</Link>
            <div className="relative">
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={brandsOpen}
                onClick={() => setBrandsOpen(!brandsOpen)}
                className="flex items-center gap-1"
              >
                Brands <ChevronDown className="size-3" />
              </button>
              {brandsOpen && (
                <ul className="absolute left-0 top-full z-50 mt-3 min-w-48 rounded-lg border border-border bg-background p-2 shadow-xl">
                  {brands.map(value => (
                    <li key={value}>
                      <button
                        type="button"
                        onClick={() => {
                          setBrand(value)
                          setBrandsOpen(false)
                          document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted hover:text-primary"
                      >
                        {value}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setAddCar(true)} className="button-secondary hidden sm:flex">
              <Plus className="size-4" /> List a car
            </button>
            <button onClick={() => setAuth(true)} className="button-secondary hidden sm:flex">
              <CircleUserRound className="size-4" /> Account
            </button>
            <button onClick={() => setMenu(!menu)} className="icon-button lg:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </button>
          </div>
        </div>
        {menu && (
          <nav aria-label="Home mobile navigation" className="border-t border-border px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-4 text-sm">
              <Link href="/fleet" onClick={() => setMenu(false)}>Fleet</Link>
              <Link href="/about" onClick={() => setMenu(false)}>About</Link>
              <Link href="/testimonials" onClick={() => setMenu(false)}>Testimonials</Link>
              <Link href="/contact" onClick={() => setMenu(false)}>Contact</Link>
              <Link href="/locations" onClick={() => setMenu(false)}>Locations</Link>
              <Link href="/guide" onClick={() => setMenu(false)}>Guide</Link>
              <details>
                <summary className="cursor-pointer">Browse by brand</summary>
                <div className="mt-2 flex flex-col gap-3 pl-3">
                  {brands.slice(1).map(value => (
                    <button
                      key={value}
                      className="text-left"
                      onClick={() => {
                        setBrand(value)
                        setMenu(false)
                        document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </details>
              <button className="text-left text-primary" onClick={() => { setAddCar(true); setMenu(false) }}>
                List a car
              </button>
              <button className="text-left" onClick={() => { setAuth(true); setMenu(false) }}>
                Account
              </button>
            </div>
          </nav>
        )}
      </header>
      {demoMode && (
        <div role="status" className="border-b border-primary/20 bg-primary/5 px-5 py-3 text-center text-sm text-muted-foreground">
          Demo mode: sample cars and booking previews are available. No account or booking data is saved.
        </div>
      )}
      <main>
        <section className="hero-grid relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-20 lg:grid-cols-[.82fr_1.18fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-28">
            <div className="relative z-10">
              <p className="eyebrow"><span className="size-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" /> Premium mobility, island wide</p>
              <h1 className="mt-6 max-w-xl text-5xl font-semibold leading-[.95] tracking-[-.07em] sm:text-7xl">Move different<span className="text-primary">.</span></h1>
              <p className="mt-6 max-w-md text-lg leading-8 text-muted-foreground">
                Rent the car that matches your next chapter. Curated vehicles, transparent JMD pricing, pickup points across Jamaica.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#fleet" className="button-primary">Explore the fleet <ArrowRight className="size-4" /></a>
                <button onClick={() => setAddCar(true)} className="button-secondary"><Plus className="size-4" /> List your car</button>
              </div>
              <div className="mt-12 flex gap-8 text-sm">
                <div><p className="text-2xl font-semibold">{cars.length}</p><p className="text-muted-foreground">vehicles ready</p></div>
                <div><p className="text-2xl font-semibold">14</p><p className="text-muted-foreground">parishes covered</p></div>
                <div><p className="text-2xl font-semibold">4.9</p><p className="text-muted-foreground">rider rating</p></div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
              {featured[0] && <img src={featured[0].image_url} alt="Featured premium rental car" className="relative aspect-[1.25] w-full rounded-4xl object-cover shadow-2xl" />}
              {featured[0] && (
                <div className="absolute bottom-5 left-5 rounded-2xl border border-white/15 bg-black/55 px-4 py-3 backdrop-blur-xl">
                  <p className="text-xs text-white/60">Featured drive</p>
                  <p className="font-semibold">{featured[0].brand} {featured[0].model}</p>
                </div>
              )}
            </div>
          </div>
        </section>
        <section id="fleet" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="eyebrow">The collection</p><h2 className="mt-3 text-4xl font-semibold tracking-tight">Find your frequency.</h2></div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="relative">
                <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
                <input className="field pl-9" placeholder="Search cars" value={query} onChange={e => setQuery(e.target.value)} />
              </label>
              <select className="field sm:w-48" value={brand} onChange={e => setBrand(e.target.value)} aria-label="Filter cars by brand">
                {brands.map(value => <option key={value}>{value}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map(car => <CarCard key={car.id} car={car} onRent={setSelected} />)}
          </div>
        </section>
        <section id="about" className="border-y border-border bg-card/40">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:px-8">
            <div><p className="eyebrow">Built for the island</p><h2 className="mt-3 text-4xl font-semibold">A better way to get around Jamaica.</h2></div>
            <p className="max-w-xl text-lg leading-8 text-muted-foreground">
              From spontaneous weekends in Portland to business trips in Kingston, drive.ja makes the entire journey feel considered. Every car is verified, every price is clear, and every pickup is simple.
            </p>
          </div>
        </section>
        <section id="reviews" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <p className="eyebrow">Rider notes</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ['“The easiest rental I’ve ever made.”', 'Alicia M.', 'Kingston'],
              ['“The Prado was spotless and ready early.”', 'Andre W.', 'Montego Bay'],
              ['“Finally, a rental experience that feels premium.”', 'Sasha R.', 'Ocho Rios'],
            ].map(([quote, name, place]) => (
              <div key={name} className="rounded-3xl border border-border bg-card p-6">
                <div className="flex gap-1 text-primary">{[1, 2, 3, 4, 5].map(i => <Star key={i} className="size-4 fill-current" />)}</div>
                <p className="mt-6 text-lg leading-7">{quote}</p>
                <p className="mt-6 text-sm text-muted-foreground">{name} · {place}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact" className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Logo /><p>Premium car rentals, Jamaica.</p><a href="mailto:hello@drive.ja">hello@drive.ja</a>
        </div>
      </footer>
      {selected && <BookingModal car={selected} onClose={() => setSelected(null)} onAuth={() => { setSelected(null); setAuth(true) }} />}
      {auth && <AuthModal onClose={() => setAuth(false)} />}
      {addCar && <AddCarModal onClose={() => setAddCar(false)} onAuth={() => { setAddCar(false); setAuth(true) }} />}
    </div>
  )
}
