import Image from 'next/image'
import Link from 'next/link'

interface LogoProps {
  className?: string
  width?: number
  height?: number
}

export function Logo({ className = '', width = 120, height = 40 }: LogoProps) {
  return (
    <Link href="/" className={`inline-block ${className}`}>
      <div className="flex items-center">
        <span className="text-2xl font-bold text-gray-900">
          D<sup className="text-xs">'</sup>LAY
        </span>
      </div>
    </Link>
  )
}

