'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function ErrorPage({
  code,
  message,
}: {
  code: number
  message: string
}) {
  const router = useRouter()
  return (
    <div className="flex-1 flex flex-col items-center justify-center h-screen bg-linear-to-r dark:from-gray-950 dark:to-gray-800 dark:text-white ">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-black to-gray-700 dark:from-gray-700 dark:to-gray-400 bg-clip-text text-transparent animate-bounce-in ">
        {code}
      </h1>
      <p className="font-bold bg-gradient-to-r from-gray-700 to-gray-400 bg-clip-text text-transparent">{message}</p>
      {
        code === 404 && (
          <p className="mt-4 text-center text-gray-500 dark:text-gray-400">
            The page you are looking for does not exist.
            <br />
            Please try
            {' '}
            <span onClick={() => router.back()} className="cursor-pointer text-primary hover:underline font-bold">going back</span>
            {' '}
            or return to the
            {' '}
            <Link href="/" className="text-primary hover:underline font-bold">homepage</Link>
            .
          </p>
        )
      }
    </div>
  )
}
