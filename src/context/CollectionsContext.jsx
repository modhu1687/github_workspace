import { createContext, useContext, useEffect, useReducer } from 'react'
import { collectionsReducer, initialCollectionsState } from '../reducers/collectionsReducer'
import { readStorage, writeStorage, STORAGE_KEYS } from '../utils/storage'

const CollectionsContext = createContext(null)

export function CollectionsProvider({ children }) {
  const [collections, dispatch] = useReducer(
    collectionsReducer,
    readStorage(STORAGE_KEYS.COLLECTIONS, initialCollectionsState)
  )

  useEffect(() => {
    writeStorage(STORAGE_KEYS.COLLECTIONS, collections)
  }, [collections])

  const value = {
    collections,
    createCollection: (name) => dispatch({ type: 'CREATE_COLLECTION', payload: { name } }),
    deleteCollection: (id) => dispatch({ type: 'DELETE_COLLECTION', payload: id }),
    renameCollection: (id, name) => dispatch({ type: 'RENAME_COLLECTION', payload: { id, name } }),
    addRepoToCollection: (collectionId, repo) =>
      dispatch({ type: 'ADD_REPO_TO_COLLECTION', payload: { collectionId, repo } }),
    removeRepoFromCollection: (collectionId, repoId) =>
      dispatch({ type: 'REMOVE_REPO_FROM_COLLECTION', payload: { collectionId, repoId } }),
  }

  return <CollectionsContext.Provider value={value}>{children}</CollectionsContext.Provider>
}

export function useCollections() {
  const ctx = useContext(CollectionsContext)
  if (!ctx) throw new Error('useCollections must be used within CollectionsProvider')
  return ctx
}
