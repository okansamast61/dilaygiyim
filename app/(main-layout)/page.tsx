import { BannerSlider } from '@/components/banners/banner-slider'
import { ProductGrid } from '@/components/products/product-grid'
import { CategoryShortcuts } from '@/components/products/category-shortcuts'

export default async function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Banner Slider - Only on Desktop */}
      <div className="hidden lg:block">
        <BannerSlider displayOnMobile={false} displayOnDesktop={true} />
      </div>

      {/* Category Shortcuts - Only on Mobile */}
      <div className="lg:hidden">
        <CategoryShortcuts />
      </div>

      {/* Product Grids */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <ProductGrid />
      </div>
    </main>
  )
}

