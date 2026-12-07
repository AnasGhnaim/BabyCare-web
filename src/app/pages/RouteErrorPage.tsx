import { useRouteError } from 'react-router-dom'
import { ErrorState } from '@/components/common/ErrorState'

/** Last resort for render errors and failed lazy chunks. */
export function RouteErrorPage() {
  const error = useRouteError()
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <ErrorState error={error} onRetry={() => window.location.reload()} />
    </div>
  )
}
