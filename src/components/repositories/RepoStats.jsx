import { formatNumber, languageColor, formatDate } from '../../utils/format'

export default function RepoStats({ repo }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <Stat label="Stars" value={formatNumber(repo.stargazers_count)} />
      <Stat label="Forks" value={formatNumber(repo.forks_count)} />
      <Stat label="Open issues" value={formatNumber(repo.open_issues_count)} />
      <Stat label="Watchers" value={formatNumber(repo.subscribers_count ?? repo.watchers_count)} />

      <div className="col-span-2 sm:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 mt-2">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: languageColor(repo.language) }} />
            {repo.language}
          </span>
        )}
        <span>Default branch: {repo.default_branch}</span>
        <span>Updated {formatDate(repo.updated_at)}</span>
        {repo.license && <span>License: {repo.license.name}</span>}
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 px-4 py-3">
      <p className="font-display font-bold text-lg text-slate-900 dark:text-slate-100">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  )
}
