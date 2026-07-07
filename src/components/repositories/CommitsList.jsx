import { timeAgo } from '../../utils/format'

export default function CommitsList({ commits }) {
  if (!commits.length) {
    return <p className="text-sm text-slate-400 py-6 text-center">No commits found.</p>
  }
  return (
    <ul className="flex flex-col gap-2">
      {commits.map((c) => (
        <li key={c.sha}>
          <a
            href={c.html_url}
            target="_blank"
            rel="noreferrer"
            className="flex items-start justify-between gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="min-w-0">
              <p className="text-sm text-slate-800 dark:text-slate-100 truncate">{c.commit?.message?.split('\n')[0]}</p>
              <p className="text-xs text-slate-400 mt-0.5">
                {c.commit?.author?.name} · {timeAgo(c.commit?.author?.date)}
              </p>
            </div>
            <span className="shrink-0 text-xs font-mono text-slate-400">{c.sha?.slice(0, 7)}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
