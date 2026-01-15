'use client'
import clsx from 'clsx'
import Cookies from 'js-cookie'
import { Computer, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useCallback, useEffect, useState } from 'react'

const Icon = [
  { theme: 'light', icon: Sun },
  { theme: 'system', icon: Computer },
  { theme: 'dark', icon: Moon },
] as const

export function ThemeButton() {
  const { resolvedTheme, theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  const toggleTheme = useCallback((theme: string) => {
    setTheme(theme)
  }, [setTheme])

  useEffect(() => {
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setMounted(true)
  }, [])

  useEffect(() => {
    if (resolvedTheme && mounted) {
      Cookies.set('theme', resolvedTheme, { path: '/' })
    }
  }, [resolvedTheme, mounted])

  if (!mounted)
    return null

  return (
    <button
      aria-label="switch theme mode"
      className="hover:cursor-pointer "
      type="button"
    >
      <div
        className="flex gap-1 rounded-full bg-gray-950/5 p-1 dark:bg-white/10"
      >
        {
          Icon.map(({ icon: Item, theme: _theme }) => {
            return (
              <div
                key={_theme}
                className={clsx(
                  'p-1',
                  _theme === theme && ' text-primary rounded-full bg-white dark:bg-white/10',
                )}
                onClick={() => toggleTheme(_theme)}
              >
                <Item size={16} />
              </div>
            )
          })
        }
      </div>
    </button>
  )
}
