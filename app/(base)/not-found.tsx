import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Not Found',
  description: 'The page you are looking for does not exist.',
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <div>
        <h2 className="font-bold">Not Found</h2>
        <p className="font-bold">Could not find requested resource</p>
        <Link href="/" className="text-primary text-2xl font-bold italic underline">Return Home</Link>
      </div>
    </div>
  )
}
