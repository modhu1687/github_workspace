export default function ErrorMessage({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/30 px-5 py-4 flex items-center justify-between gap-4">
      <p className="text-sm text-rose-600 dark:text-rose-400">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 hover:brightness-95 transition"
        >
          Retry
        </button>
      )}
    </div>
  )
}
