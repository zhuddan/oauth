import clsx from 'clsx'
import { Wrench } from 'lucide-react'
import { APP_NAME } from '@/config/app'

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div
      aria-label="App Logo"
      className={clsx('app-logo text-primary flex gap-2 justify-center font-bold text-lg', className)}
    >
      <Wrench />
      {APP_NAME}
    </div>
  )
}
