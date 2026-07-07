import { Link } from 'react-router-dom'

export default function FollowList({ users, emptyMessage = 'No users to show.' }) {
  if (!users.length) {
    return <p className="text-sm text-slate-400 py-6 text-center">{emptyMessage}</p>
  }

  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {users.map((u) => (
        <li key={u.login}>
          <Link
            to={`/users/${u.login}`}
            className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <img src={u.avatar_url} alt={u.login} className="w-9 h-9 rounded-full shrink-0" />
            <span className="text-sm text-slate-700 dark:text-slate-200 truncate">{u.login}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
