import { createContext, useContext, useEffect, useReducer } from 'react'
import { notificationsReducer, initialNotificationsState } from '../reducers/notificationsReducer'
import { readStorage, writeStorage, STORAGE_KEYS } from '../utils/storage'

const NotificationsContext = createContext(null)

export function NotificationsProvider({ children }) {
  const [notifications, dispatch] = useReducer(
    notificationsReducer,
    readStorage(STORAGE_KEYS.NOTIFICATIONS, initialNotificationsState)
  )

  useEffect(() => {
    writeStorage(STORAGE_KEYS.NOTIFICATIONS, notifications)
  }, [notifications])

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const value = {
    notifications,
    unreadCount,
    notify: (title, message) => dispatch({ type: 'ADD_NOTIFICATION', payload: { title, message } }),
    markRead: (id) => dispatch({ type: 'MARK_READ', payload: id }),
    markAllRead: () => dispatch({ type: 'MARK_ALL_READ' }),
    removeNotification: (id) => dispatch({ type: 'REMOVE_NOTIFICATION', payload: id }),
    clearAll: () => dispatch({ type: 'CLEAR_ALL' }),
  }

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext)
  if (!ctx) throw new Error('useNotifications must be used within NotificationsProvider')
  return ctx
}
