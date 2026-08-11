'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { cn } from '@/lib/utils'

const testimonials = [
  {
    name: 'Adaeze O.',
    location: 'Lagos',
    quote:
      'The craftsmanship is exceptional. My necklace arrived beautifully packaged and looks even better in person. Truly affordable luxury.',
  },
  {
    name: 'Bimpe A.',
    location: 'Abuja',
    quote:
      'I ordered a gift set for my sister and she was speechless. The perfume is divine and the delivery was faster than I expected.',
  },
  {
    name: 'Chidinma E.',
    location: 'Port Harcourt',
    quote:
      'Elegant, timeless and worth every naira. Lani Blings & Blooms has become my go-to for every special occasion.',
  },
  {
    name: 'Funke L.',
    location: 'Ibadan',
    quote:
      'Customer service was so attentive — they helped me choose the perfect ring. I felt genuinely cared for from start to finish.',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)

  const next = useCallback(
    () => setIndex((i) => (i + 1) % testimonials.length),
    [],
  )
  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const active = testimonials[index]

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <SectionHeading
        eyebrow="Testimonials"
        title="Loved By Our Customers"
      />

      <div className="relative mt-12">
        <div className="min-h-[16rem] rounded-[2rem] border border-border bg-card p-8 sm:p-12">
          <Quote className="size-10 text-gold/40" />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mt-4 flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-pretty font-serif text-xl leading-relaxed text-card-foreground sm:text-2xl">
                &ldquo;{active.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-gold/15 font-serif text-lg text-gold">
                  {active.name.charAt(0)}
                </span>
                <div>
                  <p className="font-medium text-card-foreground">
                    {active.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {active.location}, Nigeria
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  'h-2 rounded-full transition-all',
                  i === index ? 'w-8 bg-gold' : 'w-2 bg-border',
                )}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
              aria-label="Next testimonial"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
