import ErrorPage from '@/components/ui/ErrorPage'

export default function Forbidden() {
  return <ErrorPage code={403} message="Access Forbidden" />
}
