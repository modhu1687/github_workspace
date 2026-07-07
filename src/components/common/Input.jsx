export default function Input({ label, error, className = '', ...props }) {
  return (
    <label className="flex flex-col gap-1.5">
      {label && <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{label}</span>}
      <input
        className={`bg-white dark:bg-slate-900 border rounded-lg px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
          error
            ? 'border-rose-400 focus:ring-rose-200 dark:focus:ring-rose-900'
            : 'border-slate-300 dark:border-slate-700 focus:ring-indigo-200 dark:focus:ring-indigo-900 focus:border-indigo-500'
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-rose-500">{error}</span>}
    </label>
  )
}
