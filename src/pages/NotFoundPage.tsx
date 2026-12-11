import { Link } from 'react-router'
import { SearchIcon } from '../components/Icons'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('ไม่พบหน้า')
  return (
    <section className="py-20 text-center">
      <SearchIcon className="mx-auto h-16 w-16 opacity-40" />
      <h1 className="mt-4 text-3xl font-bold">404 – ไม่พบหน้าที่ต้องการ</h1>
      <Link to="/" className="btn btn-primary mt-6">
        กลับหน้าหลัก
      </Link>
    </section>
  )
}
