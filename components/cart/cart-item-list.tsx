'use client'

import Image from 'next/image'
import { useCartStore, CartItem } from '@/store/cart-store'
import { XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

interface CartItemListProps {
  items: CartItem[]
}

export function CartItemList({ items }: CartItemListProps) {
  const { removeItem, updateQuantity } = useCartStore()

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg"
        >
          <button
            onClick={() => removeItem(item.variantId)}
            className="p-1 -mt-1 -ml-1 text-gray-400 hover:text-gray-600"
            aria-label="Ürünü kaldır"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>

          <Link href={`/urun/${item.productId}`} className="flex-shrink-0">
            <div className="relative w-20 h-28 lg:w-24 lg:h-32 rounded overflow-hidden bg-gray-100">
              <Image
                src={item.imageUrl}
                alt={item.productName}
                fill
                className="object-cover"
              />
            </div>
          </Link>

          <div className="flex-1 min-w-0">
            <Link href={`/urun/${item.productId}`}>
              <h3 className="text-sm lg:text-base font-medium text-gray-900 mb-1 hover:text-red-600">
                {item.productName}
              </h3>
            </Link>
            <p className="text-xs text-gray-500">
              {item.size} - {item.color}
            </p>
            <p className="text-sm lg:text-base font-bold text-gray-900 mt-2">
              {new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY',
                minimumFractionDigits: 2,
              }).format(item.price)}
            </p>
          </div>

          <div className="flex flex-col items-end space-y-2">
            <div className="flex items-center border border-gray-300 rounded">
              <button
                onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                aria-label="Azalt"
              >
                -
              </button>
              <span className="px-3 py-1 min-w-[40px] text-center text-sm">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                aria-label="Artır"
              >
                +
              </button>
            </div>

            <p className="text-sm lg:text-base font-bold text-gray-900">
              {new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY',
                minimumFractionDigits: 2,
              }).format(item.price * item.quantity)}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

