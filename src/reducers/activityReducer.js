export const initialActivityState = {
  recentUsers: [],
  recentRepos: [],
  recentSearches: [],
}

const MAX_ITEMS = 10

function pushUnique(list, item, key) {
  const filtered = list.filter((i) => i[key] !== item[key])
  return [item, ...filtered].slice(0, MAX_ITEMS)
}

export function activityReducer(state, action) {
  switch (action.type) {
    case 'VIEW_USER':
      return { ...state, recentUsers: pushUnique(state.recentUsers, action.payload, 'login') }
    case 'VIEW_REPO':
      return { ...state, recentRepos: pushUnique(state.recentRepos, action.payload, 'id') }
    case 'SEARCH_TERM':
      return {
        ...state,
        recentSearches: pushUnique(
          state.recentSearches,
          { term: action.payload, at: Date.now() },
          'term'
        ),
      }
    case 'CLEAR_ACTIVITY':
      return initialActivityState
    default:
      return state
  }
}
