'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

interface Banner {
  id: string
  title: string | null
  description: string | null
  image_url: string
  mobile_image_url: string | null
  link_url: string | null
  link_text: string | null
}

interface BannerSliderProps {
  displayOnMobile?: boolean
  displayOnDesktop?: boolean
}

export function BannerSlider({ 
  displayOnMobile = true, 
  displayOnDesktop = true 
}: BannerSliderProps) {
  const [banners, setBanners] = useState<Banner[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    async function fetchBanners() {
      const supabase = createClient()
      const { data } = await supabase
        .from('banners')
        .select('*')
        .eq('is_active', true)
        .or(
          isMobile 
            ? `display_on_mobile.eq.true${displayOnDesktop ? ',display_on_desktop.eq.true' : ''}`
            : `display_on_desktop.eq.true${displayOnMobile ? ',display_on_mobile.eq.true' : ''}`
        )
        .or(`starts_at.is.null,starts_at.lte.${new Date().toISOString()}`)
        .or(`ends_at.is.null,ends_at.gte.${new Date().toISOString()}`)
        .order('order_index', { ascending: true })

      if (data && data.length > 0) {
        setBanners(data)
        setIsLoading(false)
      } else {
        setIsLoading(false)
      }
    }

    if ((isMobile && displayOnMobile) || (!isMobile && displayOnDesktop)) {
      fetchBanners()
    }
  }, [isMobile, displayOnMobile, displayOnDesktop])

  useEffect(() => {
    if (banners.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length)
    }, 5000) // 5 seconds

    return () => clearInterval(interval)
  }, [banners.length])

  if (isLoading || banners.length === 0) {
    return null
  }

  const currentBanner = banners[currentIndex]
  const imageUrl = isMobile && currentBanner.mobile_image_url 
    ? currentBanner.mobile_image_url 
    : currentBanner.image_url

  return (
    <div className="relative w-full overflow-hidden">
      <div className="relative aspect-[16/9] lg:aspect-[21/9]">
        <Image
          src={imageUrl}
          alt={currentBanner.title || 'Banner'}
          fill
          className="object-cover"
          priority={currentIndex === 0}
        />
        
        {/* Overlay Content */}
        {(currentBanner.title || currentBanner.description || currentBanner.link_url) && (
          <div className="absolute inset-0 flex items-center justify-start px-4 lg:px-12">
            <div className="max-w-md lg:max-w-lg text-white">
              {currentBanner.title && (
                <h2 className="text-2xl lg:text-4xl font-bold mb-2 lg:mb-4">
                  {currentBanner.title}
                </h2>
              )}
              {currentBanner.description && (
                <p className="text-sm lg:text-lg mb-4 lg:mb-6 opacity-90">
                  {currentBanner.description}
                </p>
              )}
              {currentBanner.link_url && (
                <Link
                  href={currentBanner.link_url}
                  className="inline-block bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  {currentBanner.link_text || 'İncele'}
                </Link>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Pagination Dots */}
      {banners.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex 
                  ? 'bg-red-600 w-8' 
                  : 'bg-white/50 w-2 hover:bg-white/75'
              }`}
              aria-label={`Banner ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Navigation Arrows */}
      {banners.length > 1 && (
        <>
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors"
            aria-label="Önceki banner"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % banners.length)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors"
            aria-label="Sonraki banner"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </div>
  )
}

