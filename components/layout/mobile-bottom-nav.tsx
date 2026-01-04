'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  HomeIcon,
  Squares2X2Icon,
  ShoppingBagIcon,
  UserIcon 
} from '@heroicons/react/24/outline'
import { useCartStore } from '@/store/cart-store'

export function MobileBottomNav() {
  const pathname = usePathname()
  const itemCount = useCartStore((state) => state.getItemCount())

  const navItems = [
    {
      name: 'Ana Sayfa',
      href: '/',
      icon: HomeIcon,
      active: pathname === '/',
    },
    {
      name: 'Kategoriler',
      href: '/kategoriler',
      icon: Squares2X2Icon,
      active: pathname?.startsWith('/kategori'),
    },
    {
      name: 'Sepet',
      href: '/sepet',
      icon: ShoppingBagIcon,
      active: pathname === '/sepet',
      badge: itemCount > 0 ? itemCount : undefined,
    },
    {
      name: 'Profil',
      href: '/profil',
      icon: UserIcon,
      active: pathname?.startsWith('/profil'),
    },
  ]

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-area-inset-bottom">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = item.active

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 h-full relative ${
                isActive ? 'text-red-600' : 'text-gray-600'
              }`}
            >
              <div className="relative">
                <Icon className="h-6 w-6" />
                {item.badge && (
                  <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-red-600 rounded-full min-w-[18px]">
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </div>
              <span className="text-xs mt-1">{item.name}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

