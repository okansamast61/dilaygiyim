'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Category {
  id: string
  name: string
  slug: string
  image_url: string | null
}

const defaultShortcuts = [
  { name: 'Elbise Modelleri', slug: 'elbise-modelleri' },
  { name: 'Bluz Modelleri', slug: 'bluz-modelleri' },
  { name: 'İkili Takımlar', slug: 'ikili-takimlar' },
  { name: 'Abiye Takımlar', slug: 'abiye-takimlar' },
  { name: 'Çok Satanlar', slug: 'cok-satanlar' },
]

export function CategoryShortcuts() {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    async function fetchCategories() {
      const supabase = createClient()
      
      // Try to fetch categories matching the default shortcuts
      const { data } = await supabase
        .from('categories')
        .select('id, name, slug, image_url')
        .eq('is_active', true)
        .in('slug', defaultShortcuts.map(s => s.slug))
        .order('order_index', { ascending: true })

      if (data && data.length > 0) {
        // Sort to match default order
        const sorted: Category[] = []
        defaultShortcuts.forEach(defaultShortcut => {
          const found = data.find((cat: Category) => cat.slug === defaultShortcut.slug)
          if (found) {
            sorted.push(found)
          }
        })
        setCategories(sorted)
      } else {
        // Fallback: use default shortcuts without images
        setCategories(
          defaultShortcuts.map(s => ({
            id: s.slug,
            name: s.name,
            slug: s.slug,
            image_url: null,
          }))
        )
      }
    }

    fetchCategories()
  }, [])

  return (
    <div className="px-4 py-6 bg-white border-b border-gray-200">
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-2">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/kategori/${category.slug}`}
            className="flex flex-col items-center flex-shrink-0 space-y-2 group"
          >
            <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 border-2 border-gray-200 group-hover:border-red-500 transition-colors">
              {category.image_url ? (
                <Image
                  src={category.image_url}
                  alt={category.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                  <span className="text-2xl">{category.name.charAt(0)}</span>
                </div>
              )}
            </div>
            <span className="text-xs text-center text-gray-700 group-hover:text-red-600 transition-colors max-w-[64px]">
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

