import { AlertIcon } from './Icons'

interface ErrorStateProps {
  message: string
  onRetry: () => void
  isRetrying?: boolean
}

export default function ErrorState({ message, onRetry, isRetrying }: ErrorStateProps) {
  return (
    <div role="alert" className="alert alert-error alert-vertical sm:alert-horizontal">
      <span className="flex items-center gap-2">
        <AlertIcon className="h-5 w-5 shrink-0" />
        {message}
      </span>
      <button
        type="button"
        className="btn btn-sm"
        onClick={onRetry}
        disabled={isRetrying}
      >
        {isRetrying ? 'กำลังลองใหม่...' : 'ลองใหม่อีกครั้ง'}
      </button>
    </div>
  )
}
