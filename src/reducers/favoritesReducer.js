export const initialFavoritesState = {
  repos: [],
  developers: [],
}

export function favoritesReducer(state, action) {
  switch (action.type) {
    case 'ADD_FAVORITE_REPO': {
      if (state.repos.some((r) => r.id === action.payload.id)) return state
      return { ...state, repos: [action.payload, ...state.repos] }
    }
    case 'REMOVE_FAVORITE_REPO':
      return { ...state, repos: state.repos.filter((r) => r.id !== action.payload) }
    case 'ADD_FAVORITE_DEVELOPER': {
      if (state.developers.some((d) => d.id === action.payload.id)) return state
      return { ...state, developers: [action.payload, ...state.developers] }
    }
    case 'REMOVE_FAVORITE_DEVELOPER':
      return { ...state, developers: state.developers.filter((d) => d.id !== action.payload) }
    default:
      return state
  }
}
