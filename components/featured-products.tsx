'use client'

import ProductCard from './product-card'

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: 'Classic White T-Shirt',
    category: 'Tops',
    price: 29.99,
    image: '/white-tshirt.png',
    rating: 4.5,
    reviews: 128,
  },
  {
    id: 2,
    name: 'Slim Fit Jeans',
    category: 'Bottoms',
    price: 79.99,
    image: '/blue-jeans.jpg',
    rating: 4.8,
    reviews: 245,
  },
  {
    id: 3,
    name: 'Wool Blend Sweater',
    category: 'Tops',
    price: 59.99,
    image: '/wool-sweater.jpg',
    rating: 4.6,
    reviews: 89,
  },
  {
    id: 4,
    name: 'Black Leather Jacket',
    category: 'Outerwear',
    price: 149.99,
    image: '/leather-jacket.jpg',
    rating: 4.9,
    reviews: 156,
  },
]

export default function FeaturedProducts() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Featured Collection
          </h2>
          <p className="text-muted-foreground">
            Handpicked styles that are trending right now
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
