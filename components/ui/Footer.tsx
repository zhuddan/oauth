import clsx from 'clsx'

import Link from 'next/link'
import { ThemeButton } from './ThemeButton'

export default function Footer() {
  return (
    <footer className={clsx(
      'rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800',
    )}
    >
      <div suppressHydrationWarning className="mx-auto flex w-full max-w-screen-xl items-center justify-between ">
        <ThemeButton />
        <ul className="flex flex-wrap items-center  text-sm font-medium text-gray-500 dark:text-gray-400 ">
          <li>
            <Link href="/about" className="me-4 hover:underline md:me-6">About</Link>
          </li>
        </ul>
      </div>

      <div className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">
        <span className=" ">
          © 2025
          <a
            href="https://github.com/zhuddan"
            className="hover:underline"
            target="_blank"
            rel="noreferrer noopener"
          >
            {' '}
            Zhuddan
          </a>
          . All Rights Reserved.
        </span>
      </div>
      <div className="mt-2 flex items-center justify-center  gap-2 text-xs text-gray-500 dark:text-gray-400">
        <span>
          v
          {process.env.NEXT_PUBLIC_APP_VERSION}
        </span>
        <span>
          {new Date(process.env.NEXT_PUBLIC_BUILD_TIME!).toLocaleString()}
        </span>
        <a href={`https://github.com/zhuddan/next-app/commit/${process.env.NEXT_PUBLIC_GIT_COMMIT}`} className="hover:underline" target="_blank">
          {process.env.NEXT_PUBLIC_GIT_COMMIT_SHORT}
        </a>
      </div>
    </footer>

  )
}
