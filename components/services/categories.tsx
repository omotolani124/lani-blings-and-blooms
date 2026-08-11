'use client'

import Image from 'next/image'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'

const cats = [
  {
    title: 'Fine Jewelry',
    body: 'Gold necklaces, bracelets, rings, and earrings crafted to last a lifetime.',
    image: '/images/necklace.png',
  },
  {
    title: 'Signature Fragrances',
    body: 'Captivating perfumes that leave a lasting, unforgettable impression.',
    image: '/images/perfume.png',
  },
  {
    title: 'Luxury Gift Sets',
    body: 'Thoughtfully curated collections, beautifully wrapped for every occasion.',
    image: '/images/giftset.png',
  },
]

export function Categories() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="What We Offer"
          title="Explore Our Categories"
          description="Three worlds of luxury, each designed to celebrate your unique elegance."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cats.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.1}>
              <div className="group relative h-96 overflow-hidden rounded-2xl">
                <Image
                  src={cat.image || '/placeholder.svg'}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <h3 className="font-serif text-2xl text-background">
                    {cat.title}
                  </h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-background/80">
                    {cat.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
