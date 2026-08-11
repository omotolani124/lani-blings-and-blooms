'use client'

import { motion } from 'motion/react'
import { Gem, HeartHandshake, Sparkles, Truck } from 'lucide-react'

const features = [
  {
    Icon: Gem,
    title: 'Premium Quality',
    description: 'Hand-selected pieces crafted to last a lifetime.',
  },
  {
    Icon: Truck,
    title: 'Fast Delivery',
    description: 'Swift, secure shipping to your door nationwide.',
  },
  {
    Icon: Sparkles,
    title: 'Affordable Luxury',
    description: 'Elevated design at prices that make sense.',
  },
  {
    Icon: HeartHandshake,
    title: 'Trusted Service',
    description: 'Attentive support before and after every purchase.',
  },
]

export function Features() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-gold/50"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-gold-foreground">
              <feature.Icon className="size-6" />
            </span>
            <div>
              <h3 className="font-serif text-lg text-card-foreground">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
