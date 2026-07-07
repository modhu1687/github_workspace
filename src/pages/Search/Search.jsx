import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { githubApi } from '../../services/githubApi'
import { useDebounce } from '../../hooks/useDebounce'
import { useFetch } from '../../hooks/useFetch'
import { useActivity } from '../../context/ActivityContext'
import { useSettings } from '../../context/SettingsContext'
import UserCard from '../../components/users/UserCard'
import RepoCard from '../../components/repositories/RepoCard'
import Loader from '../../components/common/Loader'
import ErrorMessage from '../../components/common/ErrorMessage'
import Pagination from '../../components/common/Pagination'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const { recordSearch } = useActivity()
  const { settings } = useSettings()

  const query = params.get('q') || ''
  const type = params.get('type') || settings.defaultSearchType || 'users'
  const language = params.get('language') || ''
  const stars = params.get('stars') || ''
  const forks = params.get('forks') || ''
  const updated = params.get('updated') === '1'
  const page = Number(params.get('page') || 1)

  const [input, setInput] = useState(query)
  const debouncedInput = useDebounce(input, 400)

  useEffect(() => {
    setInput(query)
  }, [query])

  useEffect(() => {
    if (debouncedInput === query) return
    updateParams({ q: debouncedInput, page: 1 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedInput])

  function updateParams(updates) {
    const next = new URLSearchParams(params)
    Object.entries(updates).forEach(([key, value]) => {
      if (value === '' || value === undefined || value === null || value === false) next.delete(key)
      else next.set(key, String(value))
    })
    setParams(next, { replace: true })
  }

  const fetcher = useCallback(() => {
    if (!query.trim()) return Promise.resolve(null)
    if (type === 'users') return githubApi.searchUsers(query, { page, perPage: settings.pageSize })
    return githubApi.searchRepos(query, { language, stars, forks, updated }, { page, perPage: settings.pageSize })
  }, [query, type, page, language, stars, forks, updated, settings.pageSize])

  const { data, loading, error, refetch } = useFetch(fetcher, [fetcher], { skip: !query.trim() })

  useEffect(() => {
    if (query.trim() && !loading && data) recordSearch(query.trim())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  const items = data?.items || []
  const totalPages = data ? Math.min(Math.ceil(data.total_count / settings.pageSize), 100) : 1

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-mono">Explore</p>
        <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-100">Search GitHub</h1>
      </header>

      <div className="flex flex-col gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={type === 'users' ? 'Search developers, e.g. torvalds' : 'Search repositories, e.g. react'}
          className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900 focus:border-indigo-500"
        />

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-900 rounded-lg p-1">
            {['users', 'repositories'].map((t) => (
              <button
                key={t}
                onClick={() => updateParams({ type: t, page: 1 })}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors ${
                  type === t ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {type === 'repositories' && (
            <>
              <input
                value={language}
                onChange={(e) => updateParams({ language: e.target.value, page: 1 })}
                placeholder="Language"
                className="w-28 bg-slate-100 dark:bg-slate-900 border border-transparent rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400"
              />
              <input
                value={stars}
                onChange={(e) => updateParams({ stars: e.target.value, page: 1 })}
                placeholder="Min stars"
                type="number"
                className="w-24 bg-slate-100 dark:bg-slate-900 border border-transparent rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400"
              />
              <input
                value={forks}
                onChange={(e) => updateParams({ forks: e.target.value, page: 1 })}
                placeholder="Min forks"
                type="number"
                className="w-24 bg-slate-100 dark:bg-slate-900 border border-transparent rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400"
              />
              <label className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <input
                  type="checkbox"
                  checked={updated}
                  onChange={(e) => updateParams({ updated: e.target.checked ? '1' : '', page: 1 })}
                />
                Sort by updated
              </label>
            </>
          )}
        </div>
      </div>

      {!query.trim() && (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 py-14 text-center">
          <p className="text-sm text-slate-400">Start typing to search GitHub {type}.</p>
        </div>
      )}

      {loading && <Loader label={`Searching ${type}...`} />}
      {error && <ErrorMessage message={error.message} onRetry={refetch} />}

      {!loading && !error && query.trim() && (
        <>
          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 py-14 text-center">
              <p className="text-sm text-slate-400">No results for "{query}".</p>
            </div>
          ) : (
            <div className={type === 'users' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-3' : 'grid sm:grid-cols-2 gap-3'}>
              {items.map((item) => (type === 'users' ? <UserCard key={item.id} user={item} /> : <RepoCard key={item.id} repo={item} />))}
            </div>
          )}

          <Pagination
            page={page}
            totalPages={totalPages}
            hasNext={page < totalPages}
            hasPrev={page > 1}
            onNext={() => updateParams({ page: page + 1 })}
            onPrev={() => updateParams({ page: page - 1 })}
            onGoTo={(p) => updateParams({ page: p })}
          />
        </>
      )}
    </div>
  )
}
