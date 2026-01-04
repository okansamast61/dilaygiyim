'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useCartStore } from '@/store/cart-store'
import { ProductGallery } from './product-gallery'
import { VariantSelector } from './variant-selector'
import { XMarkIcon } from '@heroicons/react/24/outline'

interface ProductDetailProps {
  product: {
    id: string
    name: string
    slug: string
    description: string | null
    short_description: string | null
    main_image_url: string
    base_price: number | null
    video_url: string | null
    fake_view_count: number
    fake_sales_range: string
    fake_review_count: number
    group_id: string | null
  }
  images: Array<{
    id: string
    image_url: string
    alt_text: string | null
    order_index: number
  }>
  variants: Array<{
    id: string
    size: string
    color: string
    color_hex: string | null
    stock_quantity: number
    price: number | null
    sku: string | null
  }>
  colorVariants: Array<{
    id: string
    name: string
    slug: string
    main_image_url: string
  }>
}

export function ProductDetail({ product, images, variants, colorVariants }: ProductDetailProps) {
  const addItem = useCartStore((state) => state.addItem)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  // Get all unique sizes and colors from variants
  const availableSizes = Array.from(new Set(variants.map(v => v.size))).sort()
  const availableColors = Array.from(
    new Set(variants.map(v => ({ color: v.color, hex: v.color_hex })))
  )

  // Find selected variant
  const selectedVariant = variants.find(
    v => v.size === selectedSize && v.color === selectedColor
  )

  // Calculate price (variant price or base price)
  const displayPrice = selectedVariant?.price || product.base_price || 0
  const isInStock = selectedVariant ? selectedVariant.stock_quantity > 0 : false

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor || !selectedVariant) {
      alert('Lütfen beden ve renk seçiniz')
      return
    }

    if (!isInStock) {
      alert('Bu ürün stokta bulunmamaktadır')
      return
    }

    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      productName: product.name,
      size: selectedVariant.size,
      color: selectedVariant.color,
      colorHex: selectedVariant.color_hex || undefined,
      price: displayPrice,
      quantity,
      imageUrl: product.main_image_url,
    })

    alert('Ürün sepete eklendi')
  }

  const allImages = [
    { url: product.main_image_url, alt: product.name },
    ...images.map(img => ({ url: img.image_url, alt: img.alt_text || product.name })),
  ]

  return (
    <div className="bg-white min-h-screen">
      {/* Desktop Layout */}
      <div className="hidden lg:grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Left: Gallery */}
        <div>
          <ProductGallery
            images={allImages}
            videoUrl={product.video_url}
            colorVariants={colorVariants}
            onImageClick={(index) => {
              setSelectedImageIndex(index)
              setShowDetailModal(true)
            }}
          />
        </div>

        {/* Right: Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            {product.short_description && (
              <p className="text-gray-600">{product.short_description}</p>
            )}
          </div>

          <div>
            <p className="text-3xl font-bold text-gray-900">
              {new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY',
                minimumFractionDigits: 2,
              }).format(displayPrice)}
            </p>
            {selectedVariant && selectedVariant.stock_quantity > 0 && (
              <p className="text-sm text-green-600 mt-1">Stokta</p>
            )}
            {selectedVariant && selectedVariant.stock_quantity === 0 && (
              <p className="text-sm text-red-600 mt-1">Stokta Yok</p>
            )}
          </div>

          <VariantSelector
            sizes={availableSizes}
            colors={availableColors}
            variants={variants}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
            onSizeSelect={setSelectedSize}
            onColorSelect={setSelectedColor}
          />

          <div className="flex items-center space-x-4">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100"
              >
                -
              </button>
              <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!selectedSize || !selectedColor || !isInStock}
              className="flex-1 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              SEPETE EKLE
            </button>
          </div>

          {product.description && (
            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold mb-4">Ürün Açıklaması</h2>
              <div
                className="prose prose-sm max-w-none text-gray-600"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Mobile Layout - Bottom Sheet Style */}
      <div className="lg:hidden">
        {/* Main Image */}
        <div className="relative aspect-[3/4] bg-gray-100">
          <Image
            src={allImages[selectedImageIndex]?.url || product.main_image_url}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
          
          {/* Close button for mobile modal view */}
          <button
            onClick={() => setShowDetailModal(false)}
            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full"
            aria-label="Kapat"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Bottom Sheet */}
        <div className="bg-white rounded-t-3xl -mt-6 relative z-10">
          <div className="px-4 pt-6 pb-24">
            <h1 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h1>
            
            <div className="mb-4">
              <p className="text-2xl font-bold text-gray-900">
                {new Intl.NumberFormat('tr-TR', {
                  style: 'currency',
                  currency: 'TRY',
                  minimumFractionDigits: 2,
                }).format(displayPrice)}
              </p>
              {selectedVariant && selectedVariant.stock_quantity > 0 && (
                <p className="text-sm text-green-600 mt-1">Stokta</p>
              )}
            </div>

            <VariantSelector
              sizes={availableSizes}
              colors={availableColors}
              variants={variants}
              selectedSize={selectedSize}
              selectedColor={selectedColor}
              onSizeSelect={setSelectedSize}
              onColorSelect={setSelectedColor}
              isMobile
            />

            <div className="flex items-center space-x-3 mt-6">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-gray-600"
                >
                  -
                </button>
                <span className="px-4 py-2 min-w-[50px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-gray-600"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor || !isInStock}
                className="flex-1 bg-red-600 text-white px-4 py-3 rounded-lg font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                SEPETE EKLE
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

