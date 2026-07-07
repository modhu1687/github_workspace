import { generateId } from '../utils/format'

export const initialCollectionsState = []

export function collectionsReducer(state, action) {
  switch (action.type) {
    case 'CREATE_COLLECTION':
      return [
        { id: generateId(), name: action.payload.name, repos: [], createdAt: Date.now() },
        ...state,
      ]
    case 'DELETE_COLLECTION':
      return state.filter((c) => c.id !== action.payload)
    case 'RENAME_COLLECTION':
      return state.map((c) => (c.id === action.payload.id ? { ...c, name: action.payload.name } : c))
    case 'ADD_REPO_TO_COLLECTION':
      return state.map((c) =>
        c.id === action.payload.collectionId
          ? {
              ...c,
              repos: c.repos.some((r) => r.id === action.payload.repo.id)
                ? c.repos
                : [action.payload.repo, ...c.repos],
            }
          : c
      )
    case 'REMOVE_REPO_FROM_COLLECTION':
      return state.map((c) =>
        c.id === action.payload.collectionId
          ? { ...c, repos: c.repos.filter((r) => r.id !== action.payload.repoId) }
          : c
      )
    default:
      return state
  }
}
