/**
 * @typedef {Object} GitHubUser
 * @property {string} login
 * @property {string} avatar_url
 * @property {string} [name]
 * @property {string} [bio]
 * @property {string} [company]
 * @property {string} [location]
 * @property {string} [blog]
 * @property {number} followers
 * @property {number} following
 * @property {number} public_repos
 */

/**
 * @typedef {Object} GitHubRepo
 * @property {number} id
 * @property {string} name
 * @property {string} full_name
 * @property {string} [description]
 * @property {number} stargazers_count
 * @property {number} forks_count
 * @property {number} open_issues_count
 * @property {string} [language]
 * @property {Object} owner
 */

/**
 * @typedef {Object} Notification
 * @property {string} id
 * @property {string} title
 * @property {string} message
 * @property {boolean} isRead
 * @property {number} createdAt
 */

/**
 * @typedef {Object} Collection
 * @property {string} id
 * @property {string} name
 * @property {GitHubRepo[]} repos
 * @property {number} createdAt
 */

export {}
