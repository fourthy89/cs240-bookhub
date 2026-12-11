import { NavLink } from 'react-router'
import { useBookStore } from '../stores/useBookStore'
import { useUiStore } from '../stores/useUiStore'

import { BookIcon, HeartIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'

const links = [
  { to: '/', label: 'หนังสือทั้งหมด', end: true },
  { to: '/explore', label: 'สำรวจหมวดหมู่', end: false },
  { to: '/collection', label: 'คอลเลกชันของฉัน', end: false },
  { to: '/about', label: 'เกี่ยวกับ', end: false },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'menu-active font-semibold' : ''

const closeDropdown = () => {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
}

export default function Navbar() {
  const count = useBookStore((s) => s.bookmarks.length)
  const theme = useUiStore((s) => s.theme)
  const toggleTheme = useUiStore((s) => s.toggleTheme)

  return (
    <header className="navbar sticky top-0 z-30 bg-base-100/90 shadow-sm backdrop-blur">
      <div className="navbar-start">
        <div className="dropdown">
          <button
            type="button"
            tabIndex={0}
            className="btn btn-ghost lg:hidden"
            aria-label="เปิดเมนู"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <ul
            tabIndex={0}
            className="menu dropdown-content z-40 mt-3 w-56 rounded-box bg-base-100 p-2 shadow"
          >
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} className={linkClass} onClick={closeDropdown}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <NavLink to="/" className="btn btn-ghost text-xl">
          <BookIcon className="h-5 w-5" />
          BookHub
        </NavLink>
      </div>

      <nav className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-1 px-1">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={linkClass}>
                {l.label}
                {l.to === '/collection' && count > 0 && (
                  <span className="badge badge-primary badge-sm">{count}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navbar-end gap-2">
        <NavLink to="/collection" className="btn btn-ghost btn-sm lg:hidden">
          <HeartIcon className="h-4 w-4" />
          {count}
        </NavLink>
        <button
          type="button"
          className="btn btn-ghost btn-circle"
          onClick={toggleTheme}
          aria-label="สลับโหมดสว่าง/มืด"
        >
          {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
        </button>
      </div>
    </header>
  )
}
