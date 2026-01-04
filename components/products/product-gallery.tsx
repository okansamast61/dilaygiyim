'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface ProductGalleryProps {
  images: Array<{ url: string; alt: string }>
  videoUrl: string | null
  colorVariants: Array<{
    id: string
    name: string
    slug: string
    main_image_url: string
  }>
  onImageClick?: (index: number) => void
}

export function ProductGallery({
  images,
  videoUrl,
  colorVariants,
  onImageClick,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-product bg-gray-100 rounded-lg overflow-hidden">
        {videoUrl && selectedIndex === 0 ? (
          <iframe
            src={videoUrl}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <Image
            src={images[selectedIndex]?.url || images[0]?.url || ''}
            alt={images[selectedIndex]?.alt || ''}
            fill
            className="object-cover cursor-pointer"
            onClick={() => onImageClick?.(selectedIndex)}
          />
        )}
      </div>

      {/* Thumbnail Gallery */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                selectedIndex === index
                  ? 'border-red-600'
                  : 'border-transparent hover:border-gray-300'
              }`}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Color Variants */}
      {colorVariants.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Renk Seçenekleri</h3>
          <div className="flex space-x-2">
            {colorVariants.map((variant) => (
              <Link
                key={variant.id}
                href={`/urun/${variant.slug}`}
                className="relative w-16 h-16 rounded-lg overflow-hidden border-2 border-gray-200 hover:border-red-500 transition-colors"
              >
                <Image
                  src={variant.main_image_url}
                  alt={variant.name}
                  fill
                  className="object-cover"
                />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

