import { formatNumber } from '../../utils/format'

export default function UserProfileHeader({ user, onFavorite, isFavorited }) {
  return (
    <div className="flex flex-col sm:flex-row gap-6">
      <img src={user.avatar_url} alt={user.login} className="w-28 h-28 rounded-2xl shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h1 className="font-display font-bold text-xl text-slate-900 dark:text-slate-100">
              {user.name || user.login}
            </h1>
            <p className="text-sm text-slate-400">@{user.login}</p>
          </div>
          <button
            onClick={onFavorite}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
              isFavorited
                ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isFavorited ? '★ Favorited' : '☆ Favorite'}
          </button>
        </div>

        {user.bio && <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{user.bio}</p>}

        <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-xs text-slate-500 dark:text-slate-400">
          {user.company && <span>🏢 {user.company}</span>}
          {user.location && <span>📍 {user.location}</span>}
          {user.blog && (
            <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline">
              🔗 {user.blog}
            </a>
          )}
        </div>

        <div className="flex gap-6 mt-4">
          <Stat label="Repositories" value={user.public_repos} />
          <Stat label="Followers" value={user.followers} />
          <Stat label="Following" value={user.following} />
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="font-display font-bold text-lg text-slate-900 dark:text-slate-100">{formatNumber(value)}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  )
}
