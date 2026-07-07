import { useSettings } from '../../context/SettingsContext'
import { useActivity } from '../../context/ActivityContext'

const THEMES = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]

const PAGE_SIZES = [10, 20, 50]

const SEARCH_TYPES = [
  { value: 'users', label: 'Users' },
  { value: 'repositories', label: 'Repositories' },
]

export default function Settings() {
  const { settings, updateSettings } = useSettings()
  const { clearActivity } = useActivity()

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      <header>
        <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-mono">Preferences</p>
        <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-100">Settings</h1>
      </header>

      <Section title="Theme" description="Choose how GitHub Workspace looks.">
        <div className="flex gap-2">
          {THEMES.map((t) => (
            <button
              key={t.value}
              onClick={() => updateSettings({ theme: t.value })}
              className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                settings.theme === t.value
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-indigo-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Pagination size" description="Number of items shown per page in lists and search results.">
        <div className="flex gap-2">
          {PAGE_SIZES.map((size) => (
            <button
              key={size}
              onClick={() => updateSettings({ pageSize: size })}
              className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                settings.pageSize === size
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-indigo-300'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Default search type" description="What the Search page searches for by default.">
        <div className="flex gap-2">
          {SEARCH_TYPES.map((t) => (
            <button
              key={t.value}
              onClick={() => updateSettings({ defaultSearchType: t.value })}
              className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                settings.defaultSearchType === t.value
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-indigo-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Activity data" description="Clear your recently viewed users, repositories, and searches.">
        <button
          onClick={clearActivity}
          className="px-4 py-2 rounded-lg text-sm font-semibold bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:brightness-95 transition"
        >
          Clear activity history
        </button>
      </Section>
    </div>
  )
}

function Section({ title, description, children }) {
  return (
    <section className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col gap-3">
      <div>
        <h2 className="font-display font-semibold text-sm text-slate-800 dark:text-slate-100">{title}</h2>
        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
      </div>
      {children}
    </section>
  )
}
