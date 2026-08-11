'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0D0D0D] px-6 py-16 text-center sm:px-12 md:py-24">
        <Image
          src="/images/cta.png"
          alt=""
          fill
          sizes="100vw"
          aria-hidden
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/80 to-[#0D0D0D]/40" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-2xl"
        >
          <span className="text-xs font-medium uppercase tracking-luxe text-gold">
            The Lani Experience
          </span>
          <h2 className="mt-4 text-balance font-serif text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
            Elevate Your Style With{' '}
            <span className="gold-gradient-text">Lani Blings &amp; Blooms</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-white/70">
            Timeless jewelry and premium fragrances, thoughtfully curated and
            delivered to your door. Your signature look awaits.
          </p>
          <Button
            render={<Link href="/services" />}
            size="lg"
            className="mt-8 h-12 gap-2 bg-gold px-8 text-sm text-gold-foreground hover:bg-gold/90"
          >
            Shop Collection
            <ArrowRight className="size-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
