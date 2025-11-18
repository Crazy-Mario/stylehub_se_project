import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-[url('/landing.jpeg')] bg-cover bg-center py-20 md:py-32">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-balance">Your Style, Our Passion</span>
          </h1>
          <p className="text-lg text-white/80 mb-8 max-w-2xl">
            Discover curated collections of clothing and accessories for every occasion. From casual to formal, find your perfect look.
          </p>
          <Link 
            href="/shop"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  )
}
