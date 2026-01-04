'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Logo } from '@/components/ui/logo'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/store/auth-store'
import { useCartStore } from '@/store/cart-store'
import { 
  Bars3Icon, 
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon 
} from '@heroicons/react/24/outline'
import { MobileMenu } from './mobile-menu'

export function MobileHeader() {
  const { user } = useAuthStore()
  const itemCount = useCartStore((state) => state.getItemCount())
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAnnouncementClosed, setIsAnnouncementClosed] = useState(false)
  const [announcement, setAnnouncement] = useState<string | null>(null)

  useEffect(() => {
    async function fetchAnnouncement() {
      const supabase = createClient()
      const { data } = await supabase
        .from('banners')
        .select('description')
        .eq('is_active', true)
        .eq('display_on_mobile', true)
        .not('description', 'is', null)
        .order('order_index', { ascending: true })
        .limit(1)
        .single()

      if (data?.description) {
        setAnnouncement(data.description)
      }
    }

    fetchAnnouncement()
  }, [])

  return (
    <>
      <header className="lg:hidden bg-white sticky top-0 z-50 border-b border-gray-200">
        {/* Announcement Bar */}
        {announcement && !isAnnouncementClosed && (
          <div className="bg-black text-white text-xs py-2 px-4 flex items-center justify-between">
            <span className="flex-1 text-center">{announcement}</span>
            <button
              onClick={() => setIsAnnouncementClosed(true)}
              className="ml-4 p-1 hover:bg-gray-800 rounded"
              aria-label="Kapat"
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Main Header */}
        <div className="flex items-center justify-between h-14 px-4">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2 -ml-2"
            aria-label="Menü"
          >
            <Bars3Icon className="h-6 w-6 text-gray-700" />
          </button>

          <Logo width={100} height={30} />

          <div className="flex items-center space-x-3">
            <Link
              href="/arama"
              className="p-2"
              aria-label="Ara"
            >
              <MagnifyingGlassIcon className="h-6 w-6 text-gray-700" />
            </Link>
            <Link
              href="/sepet"
              className="relative p-2"
              aria-label="Sepet"
            >
              <ShoppingBagIcon className="h-6 w-6 text-gray-700" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full min-w-[18px]">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  )
}

