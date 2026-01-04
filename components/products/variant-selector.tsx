'use client'

import Link from 'next/link'

interface VariantSelectorProps {
  sizes: string[]
  colors: Array<{ color: string; hex: string | null }>
  variants: Array<{
    id: string
    size: string
    color: string
    stock_quantity: number
  }>
  selectedSize: string | null
  selectedColor: string | null
  onSizeSelect: (size: string) => void
  onColorSelect: (color: string) => void
  isMobile?: boolean
}

export function VariantSelector({
  sizes,
  colors,
  variants,
  selectedSize,
  selectedColor,
  onSizeSelect,
  onColorSelect,
  isMobile = false,
}: VariantSelectorProps) {
  const isSizeAvailable = (size: string) => {
    return variants.some(v => v.size === size && v.stock_quantity > 0)
  }

  const isColorAvailable = (color: string) => {
    return variants.some(v => v.color === color && v.stock_quantity > 0)
  }

  const getVariantStock = (size: string, color: string) => {
    const variant = variants.find(v => v.size === size && v.color === color)
    return variant?.stock_quantity || 0
  }

  return (
    <div className="space-y-4">
      {/* Size Selection */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700">
            BEDEN: {selectedSize || 'Seçiniz'}
          </label>
          {selectedSize && (
            <button
              onClick={() => onSizeSelect('')}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              TEMİZLE
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => {
            const isAvailable = isSizeAvailable(size)
            const isSelected = selectedSize === size

            return (
              <button
                key={size}
                onClick={() => isAvailable && onSizeSelect(size)}
                disabled={!isAvailable}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isSelected
                    ? 'bg-gray-900 text-white'
                    : isAvailable
                    ? 'bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-400'
                    : 'bg-gray-100 border-2 border-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </div>

      {/* Color Selection */}
      {colors.length > 0 && (
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">
            RENK: {selectedColor || 'Seçiniz'}
          </label>
          <div className="flex flex-wrap gap-2">
            {colors.map((colorOption) => {
              const isAvailable = isColorAvailable(colorOption.color)
              const isSelected = selectedColor === colorOption.color

              return (
                <button
                  key={colorOption.color}
                  onClick={() => isAvailable && onColorSelect(colorOption.color)}
                  disabled={!isAvailable}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isSelected
                      ? 'bg-gray-900 text-white'
                      : isAvailable
                      ? 'bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-400'
                      : 'bg-gray-100 border-2 border-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                  style={
                    !isSelected && isAvailable && colorOption.hex
                      ? { borderColor: colorOption.hex, color: colorOption.hex }
                      : undefined
                  }
                >
                  {colorOption.color}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Size Chart Link */}
      <Link
        href="/beden-tablosu"
        className="text-sm text-red-600 hover:text-red-700 inline-block"
      >
        Beden Tablosu
      </Link>
    </div>
  )
}

