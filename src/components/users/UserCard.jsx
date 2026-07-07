import { Link } from 'react-router-dom'
import Card from '../common/Card'

export default function UserCard({ user }) {
  return (
    <Link to={`/users/${user.login}`}>
      <Card className="p-4 flex items-center gap-4 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
        <img src={user.avatar_url} alt={user.login} className="w-14 h-14 rounded-full shrink-0" />
        <div className="min-w-0">
          <p className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
            {user.name || user.login}
          </p>
          <p className="text-xs text-slate-400 truncate">@{user.login}</p>
        </div>
      </Card>
    </Link>
  )
}
