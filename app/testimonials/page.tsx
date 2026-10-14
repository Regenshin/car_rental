import Link from 'next/link'
import { ArrowRight, Quote, Star } from 'lucide-react'

const reviews = [
  ['Alicia M.', 'Kingston', 'The whole process felt calm and clear. I booked the Prado for a family weekend and pickup was seamless.'],
  ['Dwayne R.', 'Montego Bay', 'The car looked exactly like the photos, the rate was straightforward, and the team answered every question quickly.'],
  ['Nia & Andre', 'Ocho Rios', 'We wanted a stylish ride for our anniversary trip. drive.ja made it easy to find one without the usual back-and-forth.'],
  ['Marcus T.', 'Mandeville', 'Having parish and town pickup choices in one place is a game changer. I was on the road in minutes.'],
]

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold">
          drive<span className="text-primary">.ja</span>
        </Link>
        <Link href="/fleet" className="button-primary">
          Find your ride <ArrowRight className="size-4" />
        </Link>
      </header>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-12 lg:px-8">
        <p className="eyebrow"><Quote className="size-4" /> Guest notes</p>
        <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-tight md:text-7xl">
          Good trips start with a good handoff.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Real stories from drivers who chose a better way to move around Jamaica.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {reviews.map(([name, location, quote]) => (
            <article key={name} className="car-card rounded-3xl border border-border bg-card p-7">
              <div className="flex gap-1 text-primary">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-7 text-xl leading-8">&ldquo;{quote}&rdquo;</p>
              <div className="mt-8 border-t border-border pt-5">
                <p className="font-semibold">{name}</p>
                <p className="text-sm text-muted-foreground">{location}, Jamaica</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
