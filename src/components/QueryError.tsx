import { ApiError } from '../lib/api'
import ErrorState from './ErrorState'

interface QueryErrorProps {
  error: Error
  onRetry: () => void
  isRetrying?: boolean
  onNotFound: () => void
}

export default function QueryError({ error, onRetry, isRetrying, onNotFound }: QueryErrorProps) {
  if (error instanceof ApiError && error.status === 404) {
    return (
      <div role="alert" className="rounded-box bg-base-100 py-16 text-center shadow-sm">
        <p className="mb-4 text-lg">ไม่พบหน้าที่ต้องการ (อาจเกินจำนวนหน้าที่มี)</p>
        <button type="button" className="btn btn-primary" onClick={onNotFound}>
          กลับไปหน้าแรกของรายการ
        </button>
      </div>
    )
  }
  return <ErrorState message={error.message} onRetry={onRetry} isRetrying={isRetrying} />
}
