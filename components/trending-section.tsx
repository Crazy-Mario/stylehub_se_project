'use client'

export default function TrendingSection() {
  const trends = [
    { title: 'Minimalist Style', image: '/minimalist-clothing.jpg' },
    { title: 'Vintage Vibes', image: '/vintage-fashion.jpg' },
    { title: 'Streetwear', image: '/streetwear-fashion.jpg' },
  ]

  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Trending Now
          </h2>
          <p className="text-muted-foreground">
            Explore the latest styles everyone is talking about
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trends.map((trend, idx) => (
            <div
              key={idx}
              className="relative h-48 rounded-xl overflow-hidden cursor-pointer group"
            >
              <img
                src={trend.image || "/placeholder.svg"}
                alt={trend.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold text-center">
                  {trend.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
