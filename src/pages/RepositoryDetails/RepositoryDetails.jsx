import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { githubApi } from '../../services/githubApi'
import { useFetch } from '../../hooks/useFetch'
import { useActivity } from '../../context/ActivityContext'
import { useFavorites } from '../../context/FavoritesContext'
import { useNotifications } from '../../context/NotificationsContext'
import { useCollections } from '../../context/CollectionsContext'
import RepoStats from '../../components/repositories/RepoStats'
import ContributorsList from '../../components/repositories/ContributorsList'
import IssuesList from '../../components/repositories/IssuesList'
import BranchesList from '../../components/repositories/BranchesList'
import CommitsList from '../../components/repositories/CommitsList'
import Tabs from '../../components/common/Tabs'
import Loader from '../../components/common/Loader'
import ErrorMessage from '../../components/common/ErrorMessage'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'

const TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'contributors', label: 'Contributors' },
  { value: 'issues', label: 'Issues' },
  { value: 'branches', label: 'Branches' },
  { value: 'commits', label: 'Commits' },
]

export default function RepositoryDetails() {
  const { owner, repo: repoName } = useParams()
  const { viewRepo } = useActivity()
  const { addFavoriteRepo, removeFavoriteRepo, isRepoFavorited } = useFavorites()
  const { notify } = useNotifications()
  const { collections, addRepoToCollection } = useCollections()
  const [tab, setTab] = useState('overview')
  const [showCollectionModal, setShowCollectionModal] = useState(false)

  const repoFetcher = useCallback(() => githubApi.getRepo(owner, repoName), [owner, repoName])
  const { data: repo, loading, error, refetch } = useFetch(repoFetcher, [repoFetcher])

  const contributorsFetcher = useCallback(() => githubApi.getRepoContributors(owner, repoName), [owner, repoName])
  const { data: contributors, loading: contributorsLoading } = useFetch(contributorsFetcher, [contributorsFetcher], { skip: tab !== 'contributors' })

  const issuesFetcher = useCallback(() => githubApi.getRepoIssues(owner, repoName), [owner, repoName])
  const { data: issues, loading: issuesLoading } = useFetch(issuesFetcher, [issuesFetcher], { skip: tab !== 'issues' })

  const branchesFetcher = useCallback(() => githubApi.getRepoBranches(owner, repoName), [owner, repoName])
  const { data: branches, loading: branchesLoading } = useFetch(branchesFetcher, [branchesFetcher], { skip: tab !== 'branches' })

  const commitsFetcher = useCallback(() => githubApi.getRepoCommits(owner, repoName), [owner, repoName])
  const { data: commits, loading: commitsLoading } = useFetch(commitsFetcher, [commitsFetcher], { skip: tab !== 'commits' })

  useEffect(() => {
    if (repo) viewRepo(repo)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repo])

  if (loading) return <Loader label="Loading repository..." />
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />
  if (!repo) return null

  const favorited = isRepoFavorited(repo.id)

  function handleFavorite() {
    if (favorited) {
      removeFavoriteRepo(repo.id)
    } else {
      addFavoriteRepo(repo)
      notify('Repository favorited', `${repo.full_name} was added to your favorites.`)
    }
  }

  function handleAddToCollection(collectionId) {
    addRepoToCollection(collectionId, repo)
    notify('Added to collection', `${repo.full_name} was added to a collection.`)
    setShowCollectionModal(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <p className="text-sm text-slate-400">{repo.owner?.login}</p>
          <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-100">{repo.name}</h1>
          {repo.description && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{repo.description}</p>}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="secondary" onClick={() => setShowCollectionModal(true)}>+ Collection</Button>
          <Button
            variant={favorited ? 'secondary' : 'primary'}
            onClick={handleFavorite}
            className={favorited ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400' : ''}
          >
            {favorited ? '★ Favorited' : '☆ Favorite'}
          </Button>
        </div>
      </div>

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      {tab === 'overview' && <RepoStats repo={repo} />}
      {tab === 'contributors' && (contributorsLoading ? <Loader label="Loading contributors..." /> : <ContributorsList contributors={contributors || []} />)}
      {tab === 'issues' && (issuesLoading ? <Loader label="Loading issues..." /> : <IssuesList issues={issues || []} />)}
      {tab === 'branches' && (branchesLoading ? <Loader label="Loading branches..." /> : <BranchesList branches={branches || []} />)}
      {tab === 'commits' && (commitsLoading ? <Loader label="Loading commits..." /> : <CommitsList commits={commits || []} />)}

      <Modal open={showCollectionModal} onClose={() => setShowCollectionModal(false)} title="Add to collection">
        {collections.length === 0 ? (
          <p className="text-sm text-slate-400">You don't have any collections yet. Create one from the Collections page.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {collections.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => handleAddToCollection(c.id)}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-sm text-slate-700 dark:text-slate-200"
                >
                  {c.name} <span className="text-xs text-slate-400">({c.repos.length})</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Modal>
    </div>
  )
}
