import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: GridIcon },
  { to: '/search', label: 'Search', icon: SearchIcon },
  { to: '/favorites', label: 'Favorites', icon: StarIcon },
  { to: '/collections', label: 'Collections', icon: FolderIcon },
  { to: '/notifications', label: 'Notifications', icon: BellIcon },
  { to: '/settings', label: 'Settings', icon: GearIcon },
]

export default function Sidebar() {
  return (
    <aside className="w-60 shrink-0 h-screen sticky top-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-col">
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-slate-200 dark:border-slate-800">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-display font-bold text-sm">
          G
        </div>
        <span className="font-display font-bold text-sm text-slate-900 dark:text-slate-100">GitHub Workspace</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-300'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-200'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon active={isActive} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

function GridIcon({ active }) {
  const c = active ? '#4f46e5' : 'currentColor'
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="2" width="6" height="6" rx="1.3" stroke={c} strokeWidth="1.5" />
      <rect x="10" y="2" width="6" height="6" rx="1.3" stroke={c} strokeWidth="1.5" />
      <rect x="2" y="10" width="6" height="6" rx="1.3" stroke={c} strokeWidth="1.5" />
      <rect x="10" y="10" width="6" height="6" rx="1.3" stroke={c} strokeWidth="1.5" />
    </svg>
  )
}
function SearchIcon({ active }) {
  const c = active ? '#4f46e5' : 'currentColor'
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
      <circle cx="8" cy="8" r="5.2" stroke={c} strokeWidth="1.5" />
      <path d="M12.2 12.2L16 16" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
function StarIcon({ active }) {
  const c = active ? '#4f46e5' : 'currentColor'
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
      <path d="M9 1.8L11.2 6.4L16.2 7.1L12.6 10.6L13.4 15.6L9 13.2L4.6 15.6L5.4 10.6L1.8 7.1L6.8 6.4L9 1.8Z" stroke={c} strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}
function FolderIcon({ active }) {
  const c = active ? '#4f46e5' : 'currentColor'
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
      <path d="M2 4.5C2 3.7 2.7 3 3.5 3H7L8.5 5H14.5C15.3 5 16 5.7 16 6.5V13C16 13.8 15.3 14.5 14.5 14.5H3.5C2.7 14.5 2 13.8 2 13V4.5Z" stroke={c} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}
function BellIcon({ active }) {
  const c = active ? '#4f46e5' : 'currentColor'
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
      <path d="M9 2.5C6.5 2.5 5 4.3 5 6.8V9.5L3.5 12.5H14.5L13 9.5V6.8C13 4.3 11.5 2.5 9 2.5Z" stroke={c} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7.3 14.5C7.3 15.3 8 16 9 16C10 16 10.7 15.3 10.7 14.5" stroke={c} strokeWidth="1.4" />
    </svg>
  )
}
function GearIcon({ active }) {
  const c = active ? '#4f46e5' : 'currentColor'
  return (
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="2.6" stroke={c} strokeWidth="1.5" />
      <path d="M9 2.5v1.6M9 13.9v1.6M15.5 9h-1.6M4.1 9H2.5M13.4 4.6l-1.1 1.1M5.7 12.3l-1.1 1.1M13.4 13.4l-1.1-1.1M5.7 5.7L4.6 4.6" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
