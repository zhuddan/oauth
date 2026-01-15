import type { ComponentProps } from 'react'
import { Link as HeroLink } from '@heroui/react'
import Link from 'next/link'

export function AppLink({
  children,
  ...props
}: Omit<ComponentProps<typeof HeroLink>, 'as'>) {
  return (
    <HeroLink as={Link} {...props}>
      {children}
    </HeroLink>
  )
}
