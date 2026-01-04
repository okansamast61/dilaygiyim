'use client'

import { useCartStore } from '@/store/cart-store'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export function CartTotals() {
  const { getTotal } = useCartStore()
  const [shippingCost, setShippingCost] = useState(0)
  const [discount, setDiscount] = useState(0)
  const subtotal = getTotal()

  useEffect(() => {
    // Calculate shipping cost based on subtotal
    // Free shipping over 1000 TRY
    if (subtotal >= 1000) {
      setShippingCost(0)
    } else {
      // Default shipping cost (can be fetched from API)
      setShippingCost(0) // Will be calculated during checkout
    }
  }, [subtotal])

  const total = subtotal + shippingCost - discount

  return (
    <div className="bg-gray-50 rounded-lg p-6 space-y-4">
      <h2 className="text-lg font-bold text-gray-900 mb-4">SEPET TOPLAMLARI</h2>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Ara Toplam</span>
          <span className="font-medium">
            {new Intl.NumberFormat('tr-TR', {
              style: 'currency',
              currency: 'TRY',
              minimumFractionDigits: 2,
            }).format(subtotal)}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Gönderim</span>
          <span className="font-medium">
            {shippingCost === 0 ? (
              <span className="text-green-600">Ücretsiz Gönderim</span>
            ) : (
              new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY',
                minimumFractionDigits: 2,
              }).format(shippingCost)
            )}
          </span>
        </div>
        {shippingCost === 0 && (
          <p className="text-xs text-gray-500">
            Gönderim seçenekleri ödeme sırasında güncellenecektir.
          </p>
        )}

        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">İndirim</span>
            <span className="font-medium text-green-600">
              -{new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY',
                minimumFractionDigits: 2,
              }).format(discount)}
            </span>
          </div>
        )}

        <div className="border-t pt-2 mt-2">
          <div className="flex justify-between">
            <span className="font-bold text-gray-900">Toplam</span>
            <span className="font-bold text-red-600 text-lg">
              {new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY',
                minimumFractionDigits: 2,
              }).format(total)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

