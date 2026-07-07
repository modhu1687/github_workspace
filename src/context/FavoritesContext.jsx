import { createContext, useContext, useEffect, useReducer } from 'react'
import { favoritesReducer, initialFavoritesState } from '../reducers/favoritesReducer'
import { readStorage, writeStorage, STORAGE_KEYS } from '../utils/storage'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [state, dispatch] = useReducer(
    favoritesReducer,
    readStorage(STORAGE_KEYS.FAVORITES, initialFavoritesState)
  )

  useEffect(() => {
    writeStorage(STORAGE_KEYS.FAVORITES, state)
  }, [state])

  function isRepoFavorited(id) {
    return state.repos.some((r) => r.id === id)
  }
  function isDeveloperFavorited(id) {
    return state.developers.some((d) => d.id === id)
  }

  const value = {
    favorites: state,
    addFavoriteRepo: (repo) => dispatch({ type: 'ADD_FAVORITE_REPO', payload: repo }),
    removeFavoriteRepo: (id) => dispatch({ type: 'REMOVE_FAVORITE_REPO', payload: id }),
    addFavoriteDeveloper: (dev) => dispatch({ type: 'ADD_FAVORITE_DEVELOPER', payload: dev }),
    removeFavoriteDeveloper: (id) => dispatch({ type: 'REMOVE_FAVORITE_DEVELOPER', payload: id }),
    isRepoFavorited,
    isDeveloperFavorited,
  }

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
