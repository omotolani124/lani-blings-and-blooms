import { Hero } from '@/components/home/hero'
import { Features } from '@/components/home/features'
import { FeaturedProducts } from '@/components/home/featured-products'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { Testimonials } from '@/components/home/testimonials'
import { InstagramGallery } from '@/components/home/instagram-gallery'
import { CTA } from '@/components/home/cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <FeaturedProducts />
      <WhyChooseUs />
      <Testimonials />
      <InstagramGallery />
      <CTA />
    </>
  )
}
