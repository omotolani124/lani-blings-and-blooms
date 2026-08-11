import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { Story } from '@/components/about/story'
import { Stats } from '@/components/about/stats'
import { Values } from '@/components/about/values'
import { Founder } from '@/components/about/founder'
import { CTA } from '@/components/home/cta'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Discover the story behind Lani Blings & Blooms — a celebration of feminine elegance through luxury jewelry, fragrances, and curated gifts.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Journey"
        title="The Art of Elegance"
        description="A brand built on craftsmanship, authenticity, and the timeless beauty of luxury."
        breadcrumb="About"
      />
      <Story />
      <Stats />
      <Values />
      <Founder />
      <CTA />
    </>
  )
}
