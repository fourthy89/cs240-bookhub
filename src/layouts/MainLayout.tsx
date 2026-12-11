import { useEffect } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import Navbar from '../components/Navbar'
import { useUiStore } from '../stores/useUiStore'

export default function MainLayout() {
  const theme = useUiStore((s) => s.theme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <div className="flex min-h-screen flex-col bg-base-200">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>
      <ScrollRestoration />
      <footer className="footer footer-center bg-base-100 p-4 text-sm text-base-content/70">
        <p>CS240 Final Project · ข้อมูลหนังสือจาก Gutendex API (Project Gutenberg)</p>
      </footer>
    </div>
  )
}
