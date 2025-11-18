import { CATEGORIES } from '@/lib/products'

interface CategoryFilterProps {
  selectedCategory: string
  onSelectCategory: (category: string) => void
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div>
      <h3 className="font-semibold text-foreground mb-4">Categories</h3>
      <div className="space-y-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`block w-full text-left px-3 py-2 rounded-lg transition ${
              selectedCategory === category
                ? 'bg-primary text-primary-foreground font-medium'
                : 'text-foreground hover:bg-secondary'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}
