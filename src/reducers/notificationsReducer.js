import { generateId } from '../utils/format'

export const initialNotificationsState = []

export function notificationsReducer(state, action) {
  switch (action.type) {
    case 'ADD_NOTIFICATION':
      return [
        {
          id: generateId(),
          title: action.payload.title,
          message: action.payload.message,
          isRead: false,
          createdAt: Date.now(),
        },
        ...state,
      ].slice(0, 50)
    case 'MARK_READ':
      return state.map((n) => (n.id === action.payload ? { ...n, isRead: true } : n))
    case 'MARK_ALL_READ':
      return state.map((n) => ({ ...n, isRead: true }))
    case 'REMOVE_NOTIFICATION':
      return state.filter((n) => n.id !== action.payload)
    case 'CLEAR_ALL':
      return []
    default:
      return state
  }
}
