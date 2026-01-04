'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Logo } from '@/components/ui/logo'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/store/auth-store'
import { useCartStore } from '@/store/cart-store'
import { 
  MagnifyingGlassIcon, 
  ShoppingBagIcon,
  UserIcon 
} from '@heroicons/react/24/outline'

interface Category {
  id: string
  name: string
  slug: string
  children?: Category[]
}

export function DesktopHeader() {
  const { user } = useAuthStore()
  const itemCount = useCartStore((state) => state.getItemCount())
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchCategories() {
      const supabase = createClient()
      const { data } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .is('parent_id', null)
        .order('order_index', { ascending: true })

      if (data) {
        // Fetch children for each category
        const categoriesWithChildren = await Promise.all(
          data.map(async (cat) => {
            const { data: children } = await supabase
              .from('categories')
              .select('*')
              .eq('parent_id', cat.id)
              .eq('is_active', true)
              .order('order_index', { ascending: true })

            return {
              ...cat,
              children: children || [],
            }
          })
        )
        setCategories(categoriesWithChildren)
      }
      setIsLoading(false)
    }

    fetchCategories()
  }, [])

  return (
    <header className="hidden lg:block border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Main Menu */}
          <nav className="hidden md:flex space-x-8">
            {isLoading ? (
              <div className="flex space-x-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-4 w-20 bg-gray-200 animate-pulse rounded" />
                ))}
              </div>
            ) : (
              categories.map((category) => (
                <div key={category.id} className="relative group">
                  <Link
                    href={`/kategori/${category.slug}`}
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                  >
                    {category.name}
                  </Link>
                  {category.children && category.children.length > 0 && (
                    <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="py-1">
                        {category.children.map((child) => (
                          <Link
                            key={child.id}
                            href={`/kategori/${child.slug}`}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <Link
              href="/arama"
              className="p-2 text-gray-600 hover:text-gray-900"
              aria-label="Ara"
            >
              <MagnifyingGlassIcon className="h-6 w-6" />
            </Link>
            <Link
              href="/sepet"
              className="relative p-2 text-gray-600 hover:text-gray-900"
              aria-label="Sepet"
            >
              <ShoppingBagIcon className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>
            <Link
              href={user ? "/profil" : "/auth/login"}
              className="p-2 text-gray-600 hover:text-gray-900"
              aria-label={user ? "Profil" : "Giriş Yap"}
            >
              <UserIcon className="h-6 w-6" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

