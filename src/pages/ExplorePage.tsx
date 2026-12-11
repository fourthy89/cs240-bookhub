import { useSearchParams } from 'react-router'
import BookGrid from '../components/BookGrid'
import BookGridSkeleton from '../components/BookGridSkeleton'
import QueryError from '../components/QueryError'
import Pagination from '../components/Pagination'
import RecentlyViewed from '../components/RecentlyViewed'
import { useBooks, usePrefetchNextBooks } from '../hooks/useBooks'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { PAGE_SIZE } from '../lib/constants'

const TOPICS: { value: string; label: string }[] = [
  { value: '', label: 'ทั้งหมด' },
  { value: 'fiction', label: 'นิยาย' },
  { value: 'adventure', label: 'ผจญภัย' },
  { value: 'science', label: 'วิทยาศาสตร์' },
  { value: 'history', label: 'ประวัติศาสตร์' },
  { value: 'philosophy', label: 'ปรัชญา' },
  { value: 'poetry', label: 'กวีนิพนธ์' },
  { value: 'children', label: 'วรรณกรรมเด็ก' },
  { value: 'mystery', label: 'สืบสวน' },
]

const LANGUAGES: { value: string; label: string }[] = [
  { value: '', label: 'ทุกภาษา' },
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
  { value: 'es', label: 'Español' },
  { value: 'fi', label: 'Suomi' },
]

export default function ExplorePage() {
  useDocumentTitle('สำรวจหมวดหมู่')
  const [searchParams, setSearchParams] = useSearchParams()
  const topic = searchParams.get('topic') ?? ''
  const languages = searchParams.get('languages') ?? ''
  const page = Math.max(1, Math.floor(Number(searchParams.get('page'))) || 1)

  const params = { page, search: '', topic, languages }
  const { data, isPending, isError, error, refetch, isFetching, isPlaceholderData } = useBooks(params)
  usePrefetchNextBooks(params, Boolean(data?.next) && !isPlaceholderData && !topic)

  const update = (next: { topic?: string; languages?: string; page?: number }) => {
    const params = new URLSearchParams()
    const nextTopic = next.topic ?? topic
    if (nextTopic) params.set('topic', nextTopic)
    const nextLang = next.languages ?? languages
    if (nextLang) params.set('languages', nextLang)
    const nextPage = next.page ?? 1
    if (nextPage > 1) params.set('page', String(nextPage))
    setSearchParams(params)
    if (next.page !== undefined) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const topicLabel = TOPICS.find((t) => t.value === topic)?.label ?? topic
  const totalPages = data ? Math.ceil(data.count / PAGE_SIZE) : 0

  return (
    <section>
      <RecentlyViewed />

      <h1 className="text-3xl font-bold">สำรวจหมวดหมู่</h1>
      <p className="mb-4 text-base-content/70">
        เลือกหัวข้อและภาษาที่สนใจ ระบบจะเรียก API ตามตัวกรอง (เก็บไว้ใน URL แชร์ลิงก์ได้)
      </p>

      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="หัวข้อ">
          {TOPICS.map((t) => (
            <button
              key={t.value}
              type="button"
              className={`btn btn-sm ${topic === t.value ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => update({ topic: t.value })}
            >
              {t.label}
            </button>
          ))}
        </div>
        <select
          className="select select-bordered w-full lg:w-48"
          value={languages}
          onChange={(e) => update({ languages: e.target.value })}
          aria-label="ภาษา"
        >
          {LANGUAGES.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      {data && (
        <p className="mb-4 text-sm text-base-content/70">
          {isPlaceholderData
            ? 'กำลังโหลด...'
            : topic
              ? `พบ ${data.count.toLocaleString()} เล่มในหัวข้อ “${topicLabel}”`
              : `พบ ${data.count.toLocaleString()} เล่ม`}
          {isFetching && !isPlaceholderData && ' · กำลังอัปเดต...'}
        </p>
      )}

      {isPending && <BookGridSkeleton count={8} />}

      {isError && (
        <QueryError
          error={error}
          onRetry={() => void refetch()}
          isRetrying={isFetching}
          onNotFound={() => update({ page: 1 })}
        />
      )}

      {data && data.results.length === 0 && (
        <p className="py-16 text-center text-base-content/70">ไม่พบหนังสือในหัวข้อนี้</p>
      )}

      {data && data.results.length > 0 && (
        <>
          <div className={isPlaceholderData ? 'opacity-50 transition-opacity' : 'transition-opacity'}>
            <BookGrid books={data.results} />
          </div>
          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={(p) => update({ page: p })}
          />
        </>
      )}
    </section>
  )
}
