import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../../context/FavoritesContext'
import RepoCard from '../../components/repositories/RepoCard'
import Tabs from '../../components/common/Tabs'
import Button from '../../components/common/Button'

const TABS = [
  { value: 'repos', label: 'Repositories' },
  { value: 'developers', label: 'Developers' },
]

export default function Favorites() {
  const { favorites, removeFavoriteRepo, removeFavoriteDeveloper } = useFavorites()
  const [tab, setTab] = useState('repos')

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-mono">Saved</p>
        <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-100">Favorites</h1>
      </header>

      <Tabs
        tabs={[
          { ...TABS[0], count: favorites.repos.length },
          { ...TABS[1], count: favorites.developers.length },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === 'repos' && (
        favorites.repos.length === 0 ? (
          <EmptyState message="You haven't favorited any repositories yet." />
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {favorites.repos.map((repo) => (
              <RepoCard
                key={repo.id}
                repo={repo}
                actions={
                  <Button variant="ghost" onClick={() => removeFavoriteRepo(repo.id)} className="shrink-0">
                    Remove
                  </Button>
                }
              />
            ))}
          </div>
        )
      )}

      {tab === 'developers' && (
        favorites.developers.length === 0 ? (
          <EmptyState message="You haven't favorited any developers yet." />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {favorites.developers.map((dev) => (
              <div key={dev.id} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-3">
                <Link to={`/users/${dev.login}`} className="flex items-center gap-3 flex-1 min-w-0">
                  <img src={dev.avatar_url} alt={dev.login} className="w-11 h-11 rounded-full shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{dev.name || dev.login}</p>
                    <p className="text-xs text-slate-400 truncate">@{dev.login}</p>
                  </div>
                </Link>
                <Button variant="ghost" onClick={() => removeFavoriteDeveloper(dev.id)}>Remove</Button>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  )
}

function EmptyState({ message }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 py-14 text-center">
      <p className="text-sm text-slate-400">{message}</p>
    </div>
  )
}
