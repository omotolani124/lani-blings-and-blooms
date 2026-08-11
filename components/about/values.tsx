'use client'

import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { Gem, Heart, Leaf, Sparkles } from 'lucide-react'

const values = [
  {
    icon: Gem,
    title: 'Craftsmanship',
    body: 'Every piece is meticulously crafted by skilled artisans who pour passion into every detail.',
  },
  {
    icon: Heart,
    title: 'Authenticity',
    body: 'We believe in honest luxury — genuine materials, transparent sourcing, and lasting quality.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    body: 'Responsibly sourced materials and thoughtful packaging that respects our planet.',
  },
  {
    icon: Sparkles,
    title: 'Elegance',
    body: 'Timeless designs that transcend trends and celebrate the beauty of understated luxury.',
  },
]

export function Values() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="What We Stand For"
          title="Our Core Values"
          description="The principles that guide every creation and every relationship we build."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.08}>
              <div className="group h-full rounded-2xl border border-border bg-card p-8 transition-colors hover:border-primary/40">
                <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <value.icon className="size-6" />
                </div>
                <h3 className="mt-6 font-serif text-xl text-foreground">
                  {value.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {value.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
