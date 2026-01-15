import type { ReactNode } from 'react'
import Footer from '@/components/ui/Footer'
import Header from '@/components/ui/Header'
import LayoutBackground from '@/components/ui/LayoutBackground'

export default async function BaseLayout({ children }: { children: ReactNode }) {
  return (
    <section className="base-layout grid min-h-screen grid-rows-[auto_1fr_auto]">
      <LayoutBackground />
      <Header />
      <main className="flex flex-col">
        {children}
      </main>
      <Footer />
    </section>
  )
}
