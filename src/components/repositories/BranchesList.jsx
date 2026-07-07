export default function BranchesList({ branches }) {
  if (!branches.length) {
    return <p className="text-sm text-slate-400 py-6 text-center">No branches found.</p>
  }
  return (
    <ul className="flex flex-col gap-2">
      {branches.map((b) => (
        <li key={b.name} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
          <span className="text-sm font-mono text-slate-700 dark:text-slate-200">{b.name}</span>
          <span className="text-xs font-mono text-slate-400">{b.commit?.sha?.slice(0, 7)}</span>
        </li>
      ))}
    </ul>
  )
}
