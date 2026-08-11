'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, Sparkles, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 md:pt-36 md:pb-24">
      {/* soft gold glow accents */}
      <div className="pointer-events-none absolute -right-24 top-10 -z-10 size-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 -z-10 size-80 rounded-full bg-gold/5 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div className="flex flex-col items-start">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-4 py-1.5 text-xs font-medium tracking-wide text-gold"
          >
            <Sparkles className="size-3.5" />
            Affordable Luxury, Delivered Nationwide
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="mt-6 text-balance font-serif text-4xl leading-[1.1] text-foreground sm:text-5xl md:text-6xl"
          >
            Luxury Jewelry &amp; Premium Fragrances{' '}
            <span className="gold-gradient-text">Designed For Every Occasion</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Discover timeless jewelry, premium perfumes and elegant accessories
            that define your unique style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button
              render={<Link href="/services" />}
              size="lg"
              className="h-12 gap-2 px-7 text-sm"
            >
              Shop Now
              <ArrowRight className="size-4" />
            </Button>
            <Button
              render={<Link href="/services" />}
              variant="outline"
              size="lg"
              className="h-12 px-7 text-sm"
            >
              Explore Collection
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-10 flex items-center gap-6"
          >
            <div>
              <div className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Loved by 2,500+ customers
              </p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-serif text-xl text-foreground">100%</p>
              <p className="text-xs text-muted-foreground">Authentic pieces</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/20 shadow-2xl">
            <Image
              src="/images/hero.png"
              alt="Luxury gold jewelry arranged beside a premium perfume bottle"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass absolute -left-4 top-10 rounded-2xl border border-gold/30 p-4 shadow-lg sm:-left-6"
          >
            <p className="font-serif text-lg text-foreground">Nuit d&apos;Or</p>
            <p className="text-xs text-muted-foreground">New Fragrance</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass absolute -right-3 bottom-10 rounded-2xl border border-gold/30 p-4 shadow-lg sm:-right-6"
          >
            <p className="font-serif text-lg text-gold">Free Delivery</p>
            <p className="text-xs text-muted-foreground">On orders over ₦50k</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
