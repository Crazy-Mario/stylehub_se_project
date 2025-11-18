'use client'

import { useState, useMemo } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { ALL_PRODUCTS, CATEGORIES } from '@/lib/products'
import ProductCard from '@/components/product-card'
import CategoryFilter from '@/components/filters/category-filter'
import { Search, X } from 'lucide-react'
import TrendingCarousel from '@/components/trending-carousel'

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const [priceRange, setPriceRange] = useState(200)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [rating, setRating] = useState(0)
  const [searchActive, setSearchActive] = useState(false)

  const uniqueColors = useMemo(() => {
    const colors = new Set<string>()
    ALL_PRODUCTS.forEach((p) => {
      p.colors?.forEach((c) => colors.add(c))
    })
    return Array.from(colors).sort()
  }, [])

  const uniqueSizes = useMemo(() => {
    const sizes = new Set<string>()
    ALL_PRODUCTS.forEach((p) => {
      p.sizes?.forEach((s) => sizes.add(s))
    })
    return Array.from(sizes).sort()
  }, [])

  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((product) => {
      const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory
      const priceMatch = product.price <= priceRange
      const searchMatch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      
      const colorMatch =
        selectedColors.length === 0 ||
        selectedColors.some((color) => product.colors?.includes(color))
      
      const sizeMatch =
        selectedSizes.length === 0 ||
        selectedSizes.some((size) => product.sizes?.includes(size))
      
      const ratingMatch = product.rating >= rating

      return (
        categoryMatch &&
        priceMatch &&
        searchMatch &&
        colorMatch &&
        sizeMatch &&
        ratingMatch
      )
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'newest') return b.id - a.id
      return 0
    })
  }, [selectedCategory, priceRange, searchQuery, selectedColors, selectedSizes, rating, sortBy])

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    )
  }

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    )
  }

  const clearFilters = () => {
    setSelectedCategory('All')
    setPriceRange(200)
    setSearchQuery('')
    setSelectedColors([])
    setSelectedSizes([])
    setRating(0)
    setSortBy('featured')
  }

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    priceRange < 200 ||
    searchQuery ||
    selectedColors.length > 0 ||
    selectedSizes.length > 0 ||
    rating > 0

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Search Bar */}
          <div className="mb-8 relative">
            <Search size={20} className={`absolute left-3 top-3 ${searchActive ? 'text-primary' : 'text-muted-foreground'}`} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchActive(true)}
              onBlur={() => setSearchActive(!searchQuery)}
              className={`w-full pl-10 pr-12 py-2 border-2 rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none transition ${
                searchActive
                  ? 'border-primary ring-2 ring-primary/20'
                  : 'border-border hover:border-primary/50'
              }`}
            />
            <button
              onClick={() => {
                setSearchActive(true)
              }}
              className={`absolute right-3 top-2.5 p-1 rounded-lg transition ${
                searchActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              <Search size={20} />
            </button>
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSearchActive(false)
                }}
                className="absolute right-12 top-3 text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Shop Our Collection
            </h1>
            <p className="text-muted-foreground">
              Browse our carefully curated selection of clothing and accessories
            </p>
          </div>

          <TrendingCarousel />

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <div className="space-y-6">
                {/* Clear Filters Button */}
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="w-full px-4 py-2 bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition text-sm font-medium"
                  >
                    Clear All Filters
                  </button>
                )}

                {/* Categories */}
                {/* <CategoryFilter
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                /> */}

                {/* Price Range */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Price Range</h3>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full"
                    />
                    <p className="text-sm text-muted-foreground">
                      ${priceRange}
                    </p>
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Minimum Rating</h3>
                  <div className="space-y-2">
                    {[0, 3, 4, 4.5].map((r) => (
                      <button
                        key={r}
                        onClick={() => setRating(r)}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition text-sm ${
                          rating === r
                            ? 'bg-primary text-primary-foreground font-medium'
                            : 'text-foreground hover:bg-secondary'
                        }`}
                      >
                        {r === 0 ? 'All Ratings' : `${r}+ Stars`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                {uniqueColors.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-4">Colors</h3>
                    <div className="space-y-2">
                      {uniqueColors.map((color) => (
                        <label key={color} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedColors.includes(color)}
                            onChange={() => toggleColor(color)}
                            className="w-4 h-4 rounded"
                          />
                          <span className="text-sm text-foreground">{color}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sizes */}
                {uniqueSizes.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-4">Sizes</h3>
                    <div className="flex flex-wrap gap-2">
                      {uniqueSizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => toggleSize(size)}
                          className={`px-3 py-1 rounded-lg text-sm transition border ${
                            selectedSizes.includes(size)
                              ? 'bg-primary text-primary-foreground border-primary'
                              : 'border-border text-foreground hover:border-primary'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sort */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Sort By</h3>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="mb-4 text-sm text-muted-foreground">
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg mb-4">
                    No products found. Try adjusting your filters.
                  </p>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
