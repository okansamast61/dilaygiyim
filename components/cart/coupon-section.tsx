'use client'

import { useState } from 'react'

export function CouponSection() {
  const [couponCode, setCouponCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return

    setIsLoading(true)
    // TODO: Implement coupon validation
    setTimeout(() => {
      setIsLoading(false)
      alert('Kupon kodu geçersiz veya kullanılamıyor')
    }, 1000)
  }

  return (
    <div className="space-y-3">
      <div className="flex space-x-2">
        <input
          type="text"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
          placeholder="Kupon Kodu"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        />
        <button
          onClick={handleApplyCoupon}
          disabled={isLoading || !couponCode.trim()}
          className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {isLoading ? '...' : 'KUPONU ONAYLA'}
        </button>
      </div>
      <button className="w-full bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 text-sm font-medium">
        SEPETİ GÜNCELLE
      </button>
    </div>
  )
}

