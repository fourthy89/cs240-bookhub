import { useEffect, useState } from 'react'

export default function SlowNotice({ delayMs = 4000 }: { delayMs?: number }) {
  const [show, setShow] = useState<boolean>(false)

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delayMs)
    return () => clearTimeout(timer)
  }, [delayMs])

  if (!show) return null

  return (
    <p role="status" className="mb-3 text-sm text-base-content/70">
      เซิร์ฟเวอร์ Gutendex ตอบช้ากว่าปกติ กรุณารอสักครู่...
    </p>
  )
}
