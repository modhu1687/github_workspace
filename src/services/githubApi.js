const BASE_URL = 'https://api.github.com'

class GitHubApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
    this.name = 'GitHubApiError'
  }
}

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { Accept: 'application/vnd.github+json' },
  })

  if (!res.ok) {
    if (res.status === 404) throw new GitHubApiError('Not found', 404)
    if (res.status === 403) throw new GitHubApiError('Rate limit exceeded. Try again shortly.', 403)
    throw new GitHubApiError(`GitHub API error (${res.status})`, res.status)
  }

  return res.json()
}

export const githubApi = {
  getUser: (username) => request(`/users/${username}`),
  getUserRepos: (username, { page = 1, perPage = 10 } = {}) =>
    request(`/users/${username}/repos?sort=updated&per_page=${perPage}&page=${page}`),
  getUserFollowers: (username, { page = 1, perPage = 20 } = {}) =>
    request(`/users/${username}/followers?per_page=${perPage}&page=${page}`),
  getUserFollowing: (username, { page = 1, perPage = 20 } = {}) =>
    request(`/users/${username}/following?per_page=${perPage}&page=${page}`),

  getRepo: (owner, repo) => request(`/repos/${owner}/${repo}`),
  getRepoContributors: (owner, repo, { page = 1, perPage = 15 } = {}) =>
    request(`/repos/${owner}/${repo}/contributors?per_page=${perPage}&page=${page}`),
  getRepoIssues: (owner, repo, { page = 1, perPage = 15, state = 'open' } = {}) =>
    request(`/repos/${owner}/${repo}/issues?state=${state}&per_page=${perPage}&page=${page}`),
  getRepoBranches: (owner, repo, { page = 1, perPage = 15 } = {}) =>
    request(`/repos/${owner}/${repo}/branches?per_page=${perPage}&page=${page}`),
  getRepoCommits: (owner, repo, { page = 1, perPage = 15 } = {}) =>
    request(`/repos/${owner}/${repo}/commits?per_page=${perPage}&page=${page}`),

  searchUsers: (query, { page = 1, perPage = 10 } = {}) =>
    request(`/search/users?q=${encodeURIComponent(query)}&per_page=${perPage}&page=${page}`),

  searchRepos: (query, filters = {}, { page = 1, perPage = 10 } = {}) => {
    const parts = [query || 'stars:>1']
    if (filters.language) parts.push(`language:${filters.language}`)
    if (filters.stars) parts.push(`stars:>=${filters.stars}`)
    if (filters.forks) parts.push(`forks:>=${filters.forks}`)
    const sort = filters.updated ? '&sort=updated' : '&sort=stars'
    return request(`/search/repositories?q=${encodeURIComponent(parts.join(' '))}${sort}&order=desc&per_page=${perPage}&page=${page}`)
  },
}

export { GitHubApiError }
