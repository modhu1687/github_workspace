import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Generic fetch hook. `fetcher` should be a memoized async function (or wrapped
 * in useCallback by the caller) that returns data or throws.
 * Pass `deps` to control when it re-runs, and `skip` to conditionally pause it.
 */
export function useFetch(fetcher, deps = [], { skip = false } = {}) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(!skip)
  const requestId = useRef(0)

  const run = useCallback(() => {
    if (skip) return
    const id = ++requestId.current
    setLoading(true)
    setError(null)
    fetcher()
      .then((result) => {
        if (id === requestId.current) setData(result)
      })
      .catch((err) => {
        if (id === requestId.current) setError(err)
      })
      .finally(() => {
        if (id === requestId.current) setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    run()
  }, [run])

  return { data, error, loading, refetch: run }
}
