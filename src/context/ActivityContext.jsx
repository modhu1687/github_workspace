import { createContext, useContext, useEffect, useReducer } from 'react'
import { activityReducer, initialActivityState } from '../reducers/activityReducer'
import { readStorage, writeStorage, STORAGE_KEYS } from '../utils/storage'

const ActivityContext = createContext(null)

export function ActivityProvider({ children }) {
  const [activity, dispatch] = useReducer(
    activityReducer,
    readStorage(STORAGE_KEYS.ACTIVITY, initialActivityState)
  )

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ACTIVITY, activity)
  }, [activity])

  const value = {
    activity,
    viewUser: (user) => dispatch({ type: 'VIEW_USER', payload: user }),
    viewRepo: (repo) => dispatch({ type: 'VIEW_REPO', payload: repo }),
    recordSearch: (term) => dispatch({ type: 'SEARCH_TERM', payload: term }),
    clearActivity: () => dispatch({ type: 'CLEAR_ACTIVITY' }),
  }

  return <ActivityContext.Provider value={value}>{children}</ActivityContext.Provider>
}

export function useActivity() {
  const ctx = useContext(ActivityContext)
  if (!ctx) throw new Error('useActivity must be used within ActivityProvider')
  return ctx
}
