'use client'

import Image from 'next/image'
import { Reveal } from '@/components/site/reveal'

export function Founder() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl">
            <Image
              src="/images/founder.png"
              alt="Founder of Lani Blings & Blooms"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-primary">
              Meet The Founder
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <blockquote className="mt-6 font-serif text-2xl leading-snug text-foreground text-balance md:text-3xl">
              &ldquo;I wanted to create more than a brand — a feeling. A place
              where every woman finds a piece that speaks to her soul.&rdquo;
            </blockquote>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              With an eye for detail and a heart for beauty, our founder built
              Lani Blings &amp; Blooms as a celebration of feminine elegance. Her
              vision continues to shape every collection we release.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8">
              <p className="font-serif text-lg text-foreground">Lani A.</p>
              <p className="text-sm uppercase tracking-widest text-primary">
                Founder &amp; Creative Director
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
