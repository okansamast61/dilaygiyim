'use client'

import { useEffect, useState, Fragment } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Dialog, Transition } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/store/auth-store'
import { 
  HomeIcon, 
  Squares2X2Icon,
  UserIcon,
  HeartIcon,
  ChevronRightIcon 
} from '@heroicons/react/24/outline'

interface Category {
  id: string
  name: string
  slug: string
  children?: Category[]
}

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()
  const { user } = useAuthStore()
  const [categories, setCategories] = useState<Category[]>([])
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (isOpen) {
      async function fetchCategories() {
        const supabase = createClient()
        const { data } = await supabase
          .from('categories')
          .select('*')
          .eq('is_active', true)
          .is('parent_id', null)
          .order('order_index', { ascending: true })

        if (data) {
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
      }

      fetchCategories()
    }
  }, [isOpen])

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId)
      } else {
        newSet.add(categoryId)
      }
      return newSet
    })
  }

  const handleLinkClick = () => {
    onClose()
  }

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog onClose={onClose} className="relative z-50 lg:hidden">
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        </Transition.Child>

        <div className="fixed inset-0 flex items-start">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="-translate-x-full"
            enterTo="translate-x-0"
            leave="ease-in duration-200"
            leaveFrom="translate-x-0"
            leaveTo="-translate-x-full"
          >
            <Dialog.Panel className="flex flex-col h-full w-80 bg-white shadow-xl">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold">Menü</h2>
                <button
                  onClick={onClose}
                  className="p-2 -mr-2"
                  aria-label="Kapat"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              {/* Menu Content */}
              <div className="flex-1 overflow-y-auto">
                <nav className="p-4 space-y-1">
                  <Link
                    href="/"
                    onClick={handleLinkClick}
                    className={`flex items-center px-4 py-3 rounded-lg ${
                      pathname === '/' ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <HomeIcon className="h-5 w-5 mr-3" />
                    Ana Sayfa
                  </Link>

                  {categories.map((category) => (
                    <div key={category.id}>
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="flex items-center justify-between w-full px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50"
                      >
                        <span>{category.name}</span>
                        {category.children && category.children.length > 0 && (
                          <ChevronRightIcon
                            className={`h-5 w-5 transition-transform ${
                              expandedCategories.has(category.id) ? 'rotate-90' : ''
                            }`}
                          />
                        )}
                      </button>

                      {expandedCategories.has(category.id) &&
                        category.children &&
                        category.children.map((child) => (
                          <Link
                            key={child.id}
                            href={`/kategori/${child.slug}`}
                            onClick={handleLinkClick}
                            className="flex items-center pl-12 pr-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
                          >
                            {child.name}
                          </Link>
                        ))}
                    </div>
                  ))}

                  <div className="pt-4 mt-4 border-t">
                    <Link
                      href={user ? "/profil" : "/auth/login"}
                      onClick={handleLinkClick}
                      className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      <UserIcon className="h-5 w-5 mr-3" />
                      {user ? 'Profil' : 'Giriş Yap'}
                    </Link>

                    {user && (
                      <Link
                        href="/profil/favoriler"
                        onClick={handleLinkClick}
                        className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50"
                      >
                        <HeartIcon className="h-5 w-5 mr-3" />
                        Favoriler
                      </Link>
                    )}
                  </div>
                </nav>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  )
}

