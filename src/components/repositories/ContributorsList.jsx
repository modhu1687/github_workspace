export default function ContributorsList({ contributors }) {
  if (!contributors.length) {
    return <p className="text-sm text-slate-400 py-6 text-center">No contributor data available.</p>
  }
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {contributors.map((c) => (
        <li key={c.id} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60">
          <img src={c.avatar_url} alt={c.login} className="w-9 h-9 rounded-full shrink-0" />
          <div className="min-w-0">
            <p className="text-sm text-slate-700 dark:text-slate-200 truncate">{c.login}</p>
            <p className="text-xs text-slate-400">{c.contributions} commits</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
