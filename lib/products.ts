export type Product = {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
}

export const products: Product[] = [
  {
    id: 'aurelia-necklace',
    name: 'Aurelia Pendant Necklace',
    category: 'Necklaces',
    price: 42000,
    image: '/images/necklace.png',
    description:
      'A delicate 18k gold-plated pendant that catches the light with every movement.',
  },
  {
    id: 'seraphine-bracelet',
    name: 'Seraphine Diamond Bracelet',
    category: 'Bracelets',
    price: 38500,
    image: '/images/bracelet.png',
    description:
      'A refined chain bracelet set with hand-selected stones for understated brilliance.',
  },
  {
    id: 'celeste-earrings',
    name: 'Celeste Pearl Earrings',
    category: 'Earrings',
    price: 29900,
    image: '/images/earrings.png',
    description:
      'Timeless drop earrings pairing warm gold with luminous freshwater pearls.',
  },
  {
    id: 'lumiere-ring',
    name: 'Lumière Solitaire Ring',
    category: 'Rings',
    price: 55000,
    image: '/images/ring.png',
    description:
      'A single radiant stone crowning a sculpted band — a quiet statement of intent.',
  },
  {
    id: 'nuit-parfum',
    name: 'Nuit d’Or Eau de Parfum',
    category: 'Perfumes',
    price: 34000,
    image: '/images/perfume.png',
    description:
      'An amber-warm fragrance with notes of jasmine, vanilla and soft oud.',
  },
  {
    id: 'maison-giftset',
    name: 'Maison Signature Gift Set',
    category: 'Gift Sets',
    price: 68000,
    image: '/images/giftset.png',
    description:
      'A curated pairing of jewelry and fragrance, presented in signature gold packaging.',
  },
]

export const categories = [
  'Necklaces',
  'Bracelets',
  'Earrings',
  'Rings',
  'Perfumes',
  'Gift Sets',
]

export function formatNaira(amount: number) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount)
}
