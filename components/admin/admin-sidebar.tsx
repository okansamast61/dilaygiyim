'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Squares2X2Icon,
  TagIcon,
  PhotoIcon,
  TicketIcon,
  TruckIcon,
  UsersIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: Squares2X2Icon },
  { name: 'Ürünler', href: '/admin/products', icon: TagIcon },
  { name: 'Kategoriler', href: '/admin/categories', icon: Squares2X2Icon },
  { name: 'Bannerlar', href: '/admin/banners', icon: PhotoIcon },
  { name: 'Kampanyalar', href: '/admin/campaigns', icon: TicketIcon },
  { name: 'Kargo', href: '/admin/shipping', icon: TruckIcon },
  { name: 'Kullanıcılar', href: '/admin/users', icon: UsersIcon },
  { name: 'Ayarlar', href: '/admin/settings', icon: Cog6ToothIcon },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-64 lg:bg-gray-900">
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-800">
          <span className="text-xl font-bold text-white">D'LAY Admin</span>
        </div>
        <nav className="flex flex-1 flex-col px-3 py-4">
          <ul className="flex flex-1 flex-col gap-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`)
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </div>
  )
}

