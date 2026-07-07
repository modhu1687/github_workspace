const PREFIX = 'gh-workspace:'

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeStorage(key) {
  localStorage.removeItem(PREFIX + key)
}

export const STORAGE_KEYS = {
  AUTH: 'auth',
  FAVORITES: 'favorites',
  COLLECTIONS: 'collections',
  NOTIFICATIONS: 'notifications',
  SETTINGS: 'settings',
  ACTIVITY: 'activity',
}
