import ErrorPage from '@/components/ui/ErrorPage'

export default function Unauthorized() {
  return (
    <ErrorPage code={401} message="Unauthorized Access" />
  )
}
