import { DesktopHeader } from '@/components/layout/desktop-header'
import { MobileHeader } from '@/components/layout/mobile-header'
import { MobileBottomNav } from '@/components/layout/mobile-bottom-nav'
import { Footer } from '@/components/layout/footer'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <DesktopHeader />
      <MobileHeader />
      {children}
      <Footer />
      <MobileBottomNav />
    </>
  )
}

