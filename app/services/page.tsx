import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { Categories } from '@/components/services/categories'
import { Collection } from '@/components/services/collection'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { CTA } from '@/components/home/cta'

export const metadata: Metadata = {
  title: 'Services & Collection',
  description:
    'Browse the full Lani Blings & Blooms collection — fine gold jewelry, signature fragrances, and luxury gift sets curated for the modern woman.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services & Shop"
        title="Luxury, Curated"
        description="From radiant jewelry to captivating scents, discover pieces made to be treasured."
        breadcrumb="Services"
      />
      <Categories />
      <Collection />
      <WhyChooseUs />
      <CTA />
    </>
  )
}
