interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const start = Math.max(1, Math.min(page - 2, totalPages - 4))
  const end = Math.min(totalPages, start + 4)
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i)

  return (
    <div className="mt-8 flex justify-center">
      <div className="join">
        <button
          type="button"
          className="join-item btn"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          aria-label="หน้าก่อนหน้า"
        >
          «
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            className={`join-item btn ${p === page ? 'btn-active btn-primary' : ''}`}
            onClick={() => onChange(p)}
            aria-label={`หน้า ${p}`}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          className="join-item btn"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          aria-label="หน้าถัดไป"
        >
          »
        </button>
      </div>
    </div>
  )
}
