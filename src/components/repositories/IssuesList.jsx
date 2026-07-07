import { timeAgo } from '../../utils/format'

export default function IssuesList({ issues }) {
  if (!issues.length) {
    return <p className="text-sm text-slate-400 py-6 text-center">No open issues 🎉</p>
  }
  return (
    <ul className="flex flex-col gap-2">
      {issues.map((issue) => (
        <li key={issue.id}>
          <a
            href={issue.html_url}
            target="_blank"
            rel="noreferrer"
            className="flex items-start justify-between gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="min-w-0">
              <p className="text-sm text-slate-800 dark:text-slate-100 truncate">{issue.title}</p>
              <p className="text-xs text-slate-400 mt-0.5">#{issue.number} opened {timeAgo(issue.created_at)} by {issue.user?.login}</p>
            </div>
            <span className="shrink-0 text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
              {issue.state}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
