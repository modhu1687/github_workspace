import { useNavigate } from 'react-router-dom'
import { useActivity } from '../../context/ActivityContext'
import { useFavorites } from '../../context/FavoritesContext'
import { useCollections } from '../../context/CollectionsContext'
import { useAuth } from '../../context/AuthContext'
import Card from '../../components/common/Card'
import RepoCard from '../../components/repositories/RepoCard'
import { timeAgo } from '../../utils/format'

export default function Dashboard() {
  const { user } = useAuth()
  const { activity } = useActivity()
  const { favorites } = useFavorites()
  const { collections } = useCollections()
  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="text-sm text-slate-400">Welcome back,</p>
        <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-100">{user?.name || 'Developer'}</h1>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Favorited repos" value={favorites.repos.length} onClick={() => navigate('/favorites')} />
        <StatCard label="Favorited devs" value={favorites.developers.length} onClick={() => navigate('/favorites')} />
        <StatCard label="Collections" value={collections.length} onClick={() => navigate('/collections')} />
        <StatCard label="Recent searches" value={activity.recentSearches.length} onClick={() => navigate('/search')} />
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="font-display font-semibold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wide">
          Recently viewed developers
        </h2>
        {activity.recentUsers.length === 0 ? (
          <EmptyState message="Search for a developer to see them here." />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {activity.recentUsers.slice(0, 8).map((u) => (
              <Card
                key={u.login}
                as="button"
                onClick={() => navigate(`/users/${u.login}`)}
                className="p-3 flex items-center gap-2.5 text-left hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
              >
                <img src={u.avatar_url} alt={u.login} className="w-9 h-9 rounded-full shrink-0" />
                <span className="text-sm text-slate-700 dark:text-slate-200 truncate">{u.login}</span>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-display font-semibold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wide">
          Recently viewed repositories
        </h2>
        {activity.recentRepos.length === 0 ? (
          <EmptyState message="Open a repository to see it here." />
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {activity.recentRepos.slice(0, 4).map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-display font-semibold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wide">
          Recent searches
        </h2>
        {activity.recentSearches.length === 0 ? (
          <EmptyState message="Nothing searched yet." />
        ) : (
          <div className="flex flex-wrap gap-2">
            {activity.recentSearches.map((s) => (
              <button
                key={s.term}
                onClick={() => navigate(`/search?q=${encodeURIComponent(s.term)}`)}
                className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {s.term} <span className="text-xs text-slate-400">· {timeAgo(s.at)}</span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function StatCard({ label, value, onClick }) {
  return (
    <Card as="button" onClick={onClick} className="p-4 text-left hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
      <p className="font-display font-bold text-2xl text-slate-900 dark:text-slate-100">{value}</p>
      <p className="text-xs text-slate-400 mt-1">{label}</p>
    </Card>
  )
}

function EmptyState({ message }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 py-8 text-center">
      <p className="text-sm text-slate-400">{message}</p>
    </div>
  )
}
