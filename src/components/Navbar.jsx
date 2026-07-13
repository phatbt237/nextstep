import { NavLink } from 'react-router-dom'
import HexIcon from './HexIcon'
import { MOCK_USER } from '../lib/dataService'

const LINKS = [
  { to: '/', label: 'Trang chủ' },
  { to: '/khao-sat', label: 'Khảo sát' },
  { to: '/dashboard', label: 'Dashboard' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2">
          <HexIcon size={30} />
          <span className="font-heading text-lg font-semibold text-primary-900">
            Next<span className="text-primary-500">Step</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 sm:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-control px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary-50 text-primary-700' : 'text-text-muted hover:text-primary-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium leading-tight">{MOCK_USER.name}</p>
            <p className="text-xs text-text-muted leading-tight">{MOCK_USER.grade}</p>
          </div>
          <div className="h-9 w-9 rounded-full bg-primary-100 flex items-center justify-center font-heading text-sm font-semibold text-primary-700">
            {MOCK_USER.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  )
}
