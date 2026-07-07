import { Link } from 'react-router-dom'
import { formatNumber, languageColor } from '../../utils/format'

export default function RepoCard({ repo, actions }) {
  const [owner, name] = repo.full_name ? repo.full_name.split('/') : [repo.owner?.login, repo.name]

  return (
    <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <Link to={`/repos/${owner}/${name}`} className="min-w-0">
          <p className="font-semibold text-sm text-indigo-600 dark:text-indigo-400 truncate">{repo.full_name || `${owner}/${name}`}</p>
          {repo.description && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{repo.description}</p>
          )}
        </Link>
        {actions}
      </div>
      <div className="flex items-center gap-4 mt-3 text-xs text-slate-500 dark:text-slate-400">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: languageColor(repo.language) }} />
            {repo.language}
          </span>
        )}
        <span>★ {formatNumber(repo.stargazers_count)}</span>
        <span>⑂ {formatNumber(repo.forks_count)}</span>
        {repo.open_issues_count !== undefined && <span>⊙ {formatNumber(repo.open_issues_count)}</span>}
      </div>
    </div>
  )
}
