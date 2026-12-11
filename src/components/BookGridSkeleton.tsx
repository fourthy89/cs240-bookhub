import SlowNotice from './SlowNotice'

export default function BookGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <>
      <SlowNotice />
      <div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        aria-busy="true"
        aria-label="กำลังโหลดข้อมูล"
      >
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="card bg-base-100 shadow-sm">
            <div className="skeleton h-56 w-full rounded-b-none" />
            <div className="card-body gap-3 p-4">
              <div className="skeleton h-4 w-3/4" />
              <div className="skeleton h-3 w-1/2" />
              <div className="skeleton h-8 w-full" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
