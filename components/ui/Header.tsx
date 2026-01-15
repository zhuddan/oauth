'use client'

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
} from '@heroui/react'
import { usePathname } from 'next/navigation'
import React from 'react'
import { AppLink } from './AppLink'
import AppLogo from './AppLogo'
import { ThemeButton } from './ThemeButton'

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  return (
    <Navbar onMenuOpenChange={setIsMenuOpen} isBordered maxWidth="full">
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="sm:hidden"
        />
        <NavbarBrand as={AppLink} href="/">
          <AppLogo />
        </NavbarBrand>
      </NavbarContent>
      <NavbarContent className="hidden gap-4 sm:flex" justify="center">
        <NavbarItem isActive={pathname === '/about'}>
          <AppLink aria-current="page" href="/about">
            about
          </AppLink>
        </NavbarItem>
      </NavbarContent>
      <NavbarContent justify="end">
        <ThemeButton />
      </NavbarContent>
    </Navbar>
  )
}
