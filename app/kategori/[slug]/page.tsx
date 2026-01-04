'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { MobileFilterSheet } from '@/components/products/mobile-filter-sheet'

interface Product {
  id: string
  name: string
  slug: string
  main_image_url: string
  base_price: number | null
  fake_view_count: number
  fake_sales_range: string
}

export default function CategoryPage() {
  const params = useParams()
  const slug = params.slug as string
  
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(0)
  const [category, setCategory] = useState<{ name: string } | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const fetchProducts = useCallback(async (pageNum: number, reset = false) => {
    const supabase = createClient()
    
    // Fetch category first
    if (!category) {
      const { data: catData } = await supabase
        .from('categories')
        .select('name')
        .eq('slug', slug)
        .single()
      
      if (catData) setCategory(catData)
    }

    // Fetch products
    const from = pageNum * 20
    const to = from + 19

    const { data, error } = await supabase
      .from('products')
      .select('id, name, slug, main_image_url, base_price, fake_view_count, fake_sales_range')
      .eq('is_active', true)
      .eq('category_id', (await supabase.from('categories').select('id').eq('slug', slug).single()).data?.id)
      .range(from, to)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching products:', error)
      setIsLoading(false)
      return
    }

    if (reset) {
      setProducts(data || [])
    } else {
      setProducts(prev => [...prev, ...(data || [])])
    }

    setHasMore((data?.length || 0) === 20)
    setIsLoading(false)
  }, [slug, category])

  useEffect(() => {
    setPage(0)
    setProducts([])
    setIsLoading(true)
    fetchProducts(0, true)
  }, [slug])

  useEffect(() => {
    if (page > 0) {
      fetchProducts(page)
    }
  }, [page])

  const loadMore = () => {
    if (!isLoading && hasMore) {
      setPage(prev => prev + 1)
    }
  }

  // Infinite scroll for mobile
  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 1000
      ) {
        loadMore()
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isLoading, hasMore])

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
            {category?.name || 'Kategori'}
          </h1>
          
          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowFilters(true)}
            className="lg:hidden px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium"
          >
            Filtrele
          </button>
        </div>

        {/* Desktop Filters */}
        <div className="hidden lg:block mb-6">
          <div className="flex space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg">
              <option>Sırala</option>
              <option>Fiyat: Düşükten Yükseğe</option>
              <option>Fiyat: Yüksekten Düşüğe</option>
              <option>Yeni Ürünler</option>
              <option>Çok Satanlar</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/urun/${product.slug}`}
              className="group"
            >
              <div className="relative aspect-product mb-3 rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src={product.main_image_url}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <h3 className="text-sm lg:text-base font-medium text-gray-900 mb-1 line-clamp-2 group-hover:text-red-600 transition-colors">
                {product.name}
              </h3>
              {product.base_price && (
                <p className="text-base lg:text-lg font-bold text-gray-900">
                  {new Intl.NumberFormat('tr-TR', {
                    style: 'currency',
                    currency: 'TRY',
                    minimumFractionDigits: 2,
                  }).format(product.base_price)}
                </p>
              )}
            </Link>
          ))}
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-product bg-gray-200 rounded-lg mb-2" />
                <div className="h-4 bg-gray-200 rounded mb-1" />
                <div className="h-4 bg-gray-200 rounded w-2/3" />
              </div>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {!isLoading && hasMore && (
          <div className="text-center mt-8">
            <button
              onClick={loadMore}
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium"
            >
              Daha Fazla Yükle
            </button>
          </div>
        )}
      </div>

      {/* Mobile Filter Sheet */}
      <MobileFilterSheet isOpen={showFilters} onClose={() => setShowFilters(false)} />
    </div>
  )
}

