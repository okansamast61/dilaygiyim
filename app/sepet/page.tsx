'use client'

import { useCartStore } from '@/store/cart-store'
import { CartItemList } from '@/components/cart/cart-item-list'
import { CartTotals } from '@/components/cart/cart-totals'
import { CouponSection } from '@/components/cart/coupon-section'
import Link from 'next/link'

export default function CartPage() {
  const { items, getTotal, clearCart } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Sepetiniz Boş</h1>
          <p className="text-gray-600 mb-8">Sepetinize ürün eklemek için alışverişe devam edin.</p>
          <Link
            href="/"
            className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700"
          >
            Alışverişe Devam Et
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">
          ALIŞVERİŞ SEPETİ
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="hidden lg:grid lg:grid-cols-12 gap-4 pb-2 border-b text-sm text-gray-600">
              <div className="col-span-6">ÜRÜN</div>
              <div className="col-span-2 text-center">ADET</div>
              <div className="col-span-2 text-right">FİYAT</div>
              <div className="col-span-2 text-right">TOPLAM</div>
            </div>

            <CartItemList items={items} />
          </div>

          {/* Right: Totals & Actions */}
          <div className="lg:col-span-1 space-y-6">
            <CouponSection />

            <CartTotals />

            <Link
              href="/odeme"
              className="block w-full bg-red-600 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              ÖDEME SAYFASINA GİT
            </Link>

            <button
              onClick={clearCart}
              className="w-full text-gray-600 hover:text-gray-900 text-sm"
            >
              Sepeti Temizle
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

