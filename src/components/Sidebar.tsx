import { useState } from 'react'
import { NavLink } from 'react-router'
import { Home, Link, QrCode, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/', label: 'Home', Icon: Home },
  { to: '/links', label: 'Links', Icon: Link },
  { to: '/qr-codes', label: 'QR Codes', Icon: QrCode },
] as const

const ACTIVE_CLASSES = 'bg-indigo-50 text-indigo-700 border-indigo-500'
const INACTIVE_CLASSES = 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'

const NavItem = ({
  to,
  label,
  Icon,
}: {
  to: string
  label: string
  Icon: React.ComponentType<{ className?: string }>
}) => (
  <NavLink
    to={to}
    end={to === '/'}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors border border-transparent ${
        isActive ? ACTIVE_CLASSES : INACTIVE_CLASSES
      }`
    }
  >
    <Icon className="w-5 h-5 shrink-0" />
    {label}
  </NavLink>
)

export function Sidebar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:static lg:inset-0 lg:auto lg:z-auto`}
        aria-label="Main navigation"
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200 bg-white">
          <span className="font-semibold text-gray-900 tracking-tight">ow-shorter</span>
          <button
            onClick={() => setOpen(false)}
            className="lg:hidden p-1 rounded-md text-gray-500 hover:bg-gray-100"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </nav>
      </aside>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-md bg-white border border-gray-200 text-gray-700 shadow-sm hover:bg-gray-50"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>
    </>
  )
}
