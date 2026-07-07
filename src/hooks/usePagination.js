import { useState, useMemo } from 'react'

export function usePagination(totalItems, pageSize = 10) {
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))

  const goTo = (p) => setPage(Math.min(Math.max(1, p), totalPages))
  const next = () => goTo(page + 1)
  const prev = () => goTo(page - 1)

  const range = useMemo(() => {
    const start = (page - 1) * pageSize
    return { start, end: start + pageSize }
  }, [page, pageSize])

  return { page, totalPages, goTo, next, prev, range, hasNext: page < totalPages, hasPrev: page > 1 }
}
