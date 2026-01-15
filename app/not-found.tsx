import ErrorPage from '@/components/ui/ErrorPage'

export default function NotFound() {
  return <ErrorPage code={404} message="Resource Not Found" />
}
