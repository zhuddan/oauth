// app/providers.tsx
'use client'
import { HeroUIProvider } from '@heroui/react'

import { ThemeProvider } from 'next-themes'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute={['class', 'data-theme']}>
      <HeroUIProvider labelPlacement="outside-top">
        {children}
      </HeroUIProvider>
    </ThemeProvider>
  )
}
