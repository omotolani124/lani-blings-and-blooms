'use client'

import Image from 'next/image'
import { Reveal } from '@/components/site/reveal'

export function Story() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="absolute -left-4 -top-4 hidden size-full rounded-2xl border border-primary/30 md:block" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/story.png"
                alt="Lani Blings & Blooms atelier with gold jewelry and perfume"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-primary">
              Our Story
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-foreground text-balance md:text-4xl">
              Where luxury meets meaning
            </h2>
          </Reveal>
          <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
            <Reveal delay={0.1}>
              <p>
                Lani Blings &amp; Blooms was born from a simple belief: that true
                luxury lies in the details, the craftsmanship, and the stories
                behind every piece. Founded with a passion for timeless elegance,
                we set out to curate a collection that celebrates the modern woman.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                From radiant gold jewelry to captivating fragrances and thoughtfully
                composed gift sets, each item in our collection is chosen for its
                ability to make everyday moments feel extraordinary. We partner with
                artisans who share our commitment to quality and beauty.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Today, we are proud to adorn thousands of women who value elegance,
                authenticity, and the quiet confidence that comes from wearing
                something truly special.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
