'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'

interface Product {
  id: string
  name: string
  slug: string
  main_image_url: string
  base_price: number | null
  category_id: string | null
  fake_view_count: number
  fake_sales_range: string
  fake_review_count: number
}

interface Category {
  id: string
  name: string
  slug: string
}

export function ProductGrid() {
  const [categories, setCategories] = useState<Category[]>([])
  const [productsByCategory, setProductsByCategory] = useState<Record<string, Product[]>>({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient()
      
      // Fetch active categories
      const { data: categoryData } = await supabase
        .from('categories')
        .select('id, name, slug')
        .eq('is_active', true)
        .is('parent_id', null)
        .order('order_index', { ascending: true })
        .limit(6)

      if (!categoryData || categoryData.length === 0) {
        setIsLoading(false)
        return
      }

      setCategories(categoryData)

      // Fetch 4 products from each category
      const productsMap: Record<string, Product[]> = {}
      
      await Promise.all(
        categoryData.map(async (category: Category) => {
          const { data: productData } = await supabase
            .from('products')
            .select('id, name, slug, main_image_url, base_price, category_id, fake_view_count, fake_sales_range, fake_review_count')
            .eq('is_active', true)
            .eq('category_id', category.id)
            .order('created_at', { ascending: false })
            .limit(4)

          if (productData) {
            productsMap[category.id] = productData
          }
        })
      )

      setProductsByCategory(productsMap)
      setIsLoading(false)
    }

    fetchData()
  }, [])

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-product bg-gray-200 rounded-lg mb-2" />
            <div className="h-4 bg-gray-200 rounded mb-1" />
            <div className="h-4 bg-gray-200 rounded w-2/3" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {categories.map((category) => {
        const products = productsByCategory[category.id] || []
        
        if (products.length === 0) return null

        return (
          <div key={category.id}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                {category.name}
              </h2>
              <Link
                href={`/kategori/${category.slug}`}
                className="text-red-600 hover:text-red-700 font-medium text-sm lg:text-base"
              >
                Tümünü Gör →
              </Link>
            </div>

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
          </div>
        )
      })}
    </div>
  )
}

