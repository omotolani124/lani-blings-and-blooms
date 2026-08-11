'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'

const reasons = [
  'Carefully Selected Products',
  'Affordable Luxury',
  'Secure Shopping',
  'Fast Nationwide Delivery',
  'Excellent Customer Support',
]

export function WhyChooseUs() {
  return (
    <section className="bg-secondary/50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-gold/20 shadow-xl">
            <Image
              src="/images/story.png"
              alt="A luxury jewelry atelier with gold pieces on marble"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="glass absolute -bottom-6 -right-4 rounded-2xl border border-gold/30 p-5 text-center shadow-lg sm:-right-6">
            <p className="font-serif text-3xl text-gold">5+</p>
            <p className="text-xs text-muted-foreground">Years of elegance</p>
          </div>
        </motion.div>

        <div>
          <Reveal>
            <span className="flex items-center gap-3 text-xs font-medium uppercase tracking-luxe text-gold">
              <span className="h-px w-6 bg-gold" />
              Why Choose Us
            </span>
            <h2 className="mt-4 max-w-lg text-balance font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              A House Built On Trust, Craft &amp; Care
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
              Every Lani Blings &amp; Blooms piece is chosen with intention — so
              that luxury feels personal, accessible and unmistakably yours.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-4">
            {reasons.map((reason, i) => (
              <motion.li
                key={reason}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="size-4" />
                </span>
                <span className="text-foreground">{reason}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
