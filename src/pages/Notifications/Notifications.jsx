import { useNotifications } from '../../context/NotificationsContext'
import { timeAgo } from '../../utils/format'
import Button from '../../components/common/Button'

export default function Notifications() {
  const { notifications, markRead, markAllRead, removeNotification, clearAll, unreadCount } = useNotifications()

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-mono">Updates</p>
          <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-100">
            Notifications {unreadCount > 0 && <span className="text-indigo-500">({unreadCount})</span>}
          </h1>
        </div>
        {notifications.length > 0 && (
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={markAllRead}>Mark all read</Button>
            <Button variant="danger" onClick={clearAll}>Clear all</Button>
          </div>
        )}
      </header>

      {notifications.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 py-14 text-center">
          <p className="text-sm text-slate-400">
            You're all caught up. Actions like favoriting a repo or creating a collection will show up here.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {notifications.map((n) => (
            <li
              key={n.id}
              onClick={() => markRead(n.id)}
              className={`flex items-start justify-between gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                n.isRead
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  : 'bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                {!n.isRead && <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0" />}
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{n.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{n.message}</p>
                  <p className="text-xs text-slate-400 mt-1">{timeAgo(n.createdAt)}</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  removeNotification(n.id)
                }}
                className="shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                aria-label="Dismiss"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
