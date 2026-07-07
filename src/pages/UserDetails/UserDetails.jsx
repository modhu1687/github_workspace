import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { githubApi } from '../../services/githubApi'
import { useFetch } from '../../hooks/useFetch'
import { useActivity } from '../../context/ActivityContext'
import { useFavorites } from '../../context/FavoritesContext'
import { useNotifications } from '../../context/NotificationsContext'
import UserProfileHeader from '../../components/users/UserProfileHeader'
import FollowList from '../../components/users/FollowList'
import RepoCard from '../../components/repositories/RepoCard'
import Tabs from '../../components/common/Tabs'
import Loader from '../../components/common/Loader'
import ErrorMessage from '../../components/common/ErrorMessage'

const TABS = [
  { value: 'repos', label: 'Repositories' },
  { value: 'followers', label: 'Followers' },
  { value: 'following', label: 'Following' },
]

export default function UserDetails() {
  const { username } = useParams()
  const { viewUser } = useActivity()
  const { addFavoriteDeveloper, removeFavoriteDeveloper, isDeveloperFavorited } = useFavorites()
  const { notify } = useNotifications()
  const [tab, setTab] = useState('repos')

  const userFetcher = useCallback(() => githubApi.getUser(username), [username])
  const { data: user, loading, error, refetch } = useFetch(userFetcher, [userFetcher])

  const reposFetcher = useCallback(() => githubApi.getUserRepos(username, { perPage: 20 }), [username])
  const { data: repos, loading: reposLoading } = useFetch(reposFetcher, [reposFetcher], { skip: tab !== 'repos' })

  const followersFetcher = useCallback(() => githubApi.getUserFollowers(username), [username])
  const { data: followers, loading: followersLoading } = useFetch(followersFetcher, [followersFetcher], { skip: tab !== 'followers' })

  const followingFetcher = useCallback(() => githubApi.getUserFollowing(username), [username])
  const { data: following, loading: followingLoading } = useFetch(followingFetcher, [followingFetcher], { skip: tab !== 'following' })

  useEffect(() => {
    if (user) viewUser({ login: user.login, avatar_url: user.avatar_url, id: user.id })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  if (loading) return <Loader label="Loading profile..." />
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />
  if (!user) return null

  const favorited = isDeveloperFavorited(user.id)

  function handleFavorite() {
    if (favorited) {
      removeFavoriteDeveloper(user.id)
    } else {
      addFavoriteDeveloper({ id: user.id, login: user.login, avatar_url: user.avatar_url, name: user.name })
      notify('Developer favorited', `${user.login} was added to your favorites.`)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <UserProfileHeader user={user} onFavorite={handleFavorite} isFavorited={favorited} />

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      {tab === 'repos' && (
        reposLoading ? <Loader label="Loading repositories..." /> : (
          <div className="grid sm:grid-cols-2 gap-3">
            {(repos || []).map((repo) => <RepoCard key={repo.id} repo={repo} />)}
          </div>
        )
      )}

      {tab === 'followers' && (
        followersLoading ? <Loader label="Loading followers..." /> : (
          <FollowList users={followers || []} emptyMessage="No followers yet." />
        )
      )}

      {tab === 'following' && (
        followingLoading ? <Loader label="Loading following..." /> : (
          <FollowList users={following || []} emptyMessage="Not following anyone." />
        )
      )}
    </div>
  )
}
