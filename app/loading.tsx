'use client'
import { CircularProgress } from '@heroui/react'

export default function Loading() {
  return (
    <div role="status" className="flex-1 min-h-screen flex items-center justify-center">
      <CircularProgress aria-label="Loading..." />
    </div>
  )
}
