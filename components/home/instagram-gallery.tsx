'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { InstagramIcon } from '@/components/site/instagram-icon'
import { SectionHeading } from '@/components/site/section-heading'

const images = [
  { src: '/images/gallery-1.png', alt: 'Layered gold bracelets on a wrist', span: 'row-span-2' },
  { src: '/images/gallery-2.png', alt: 'Layered gold necklace on a neckline', span: '' },
  { src: '/images/gallery-3.png', alt: 'Premium perfume bottles on display', span: '' },
  { src: '/images/gallery-4.png', alt: 'Gold hoop earrings on a surface', span: 'row-span-2' },
  { src: '/images/gallery-5.png', alt: 'Luxury gift box with gold ribbon', span: '' },
  { src: '/images/gallery-6.png', alt: 'Hand with gold ring holding perfume', span: '' },
]

export function InstagramGallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <SectionHeading
        eyebrow="@laniblingsblooms"
        title="Follow The Glow"
        description="A glimpse into the Lani Blings & Blooms world. Tag us to be featured."
      />

      <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:grid-cols-4">
        {images.map((image, i) => (
          <motion.a
            key={image.src}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className={`group relative overflow-hidden rounded-2xl ${image.span}`}
          >
            <Image
              src={image.src || '/placeholder.svg'}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <InstagramIcon className="size-7 text-white" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
