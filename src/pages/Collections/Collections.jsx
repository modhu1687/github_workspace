import { useState } from 'react'
import { useCollections } from '../../context/CollectionsContext'
import RepoCard from '../../components/repositories/RepoCard'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import Input from '../../components/common/Input'

export default function Collections() {
  const { collections, createCollection, deleteCollection, renameCollection, removeRepoFromCollection } = useCollections()
  const [showCreate, setShowCreate] = useState(false)
  const [name, setName] = useState('')
  const [expanded, setExpanded] = useState(null)
  const [renamingId, setRenamingId] = useState(null)
  const [renameValue, setRenameValue] = useState('')

  function handleCreate(e) {
    e.preventDefault()
    if (!name.trim()) return
    createCollection(name.trim())
    setName('')
    setShowCreate(false)
  }

  function startRename(c) {
    setRenamingId(c.id)
    setRenameValue(c.name)
  }

  function commitRename(id) {
    if (renameValue.trim()) renameCollection(id, renameValue.trim())
    setRenamingId(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-mono">Organize</p>
          <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-100">Collections</h1>
        </div>
        <Button onClick={() => setShowCreate(true)}>+ New collection</Button>
      </header>

      {collections.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 py-14 text-center">
          <p className="text-sm text-slate-400">No collections yet. Create one to start grouping repositories.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {collections.map((c) => (
            <div key={c.id} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                {renamingId === c.id ? (
                  <input
                    autoFocus
                    value={renameValue}
                    onChange={(e) => setRenameValue(e.target.value)}
                    onBlur={() => commitRename(c.id)}
                    onKeyDown={(e) => e.key === 'Enter' && commitRename(c.id)}
                    className="bg-slate-100 dark:bg-slate-800 rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                ) : (
                  <button
                    onClick={() => setExpanded(expanded === c.id ? null : c.id)}
                    className="flex items-center gap-2 font-semibold text-sm text-slate-900 dark:text-slate-100"
                  >
                    <span className={`transition-transform ${expanded === c.id ? 'rotate-90' : ''}`}>▸</span>
                    {c.name}
                    <span className="text-xs font-normal text-slate-400">({c.repos.length})</span>
                  </button>
                )}
                <div className="flex items-center gap-1">
                  <Button variant="ghost" onClick={() => startRename(c)}>Rename</Button>
                  <Button variant="danger" onClick={() => deleteCollection(c.id)}>Delete</Button>
                </div>
              </div>

              {expanded === c.id && (
                <div className="border-t border-slate-100 dark:border-slate-800 p-4">
                  {c.repos.length === 0 ? (
                    <p className="text-sm text-slate-400 text-center py-4">
                      Add repositories from any repository page using "+ Collection".
                    </p>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-3">
                      {c.repos.map((repo) => (
                        <RepoCard
                          key={repo.id}
                          repo={repo}
                          actions={
                            <Button variant="ghost" onClick={() => removeRepoFromCollection(c.id, repo.id)}>
                              Remove
                            </Button>
                          }
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="New collection">
        <form onSubmit={handleCreate} className="flex flex-col gap-4">
          <Input
            autoFocus
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Frontend Repositories"
          />
          <Button type="submit" className="w-full">Create</Button>
        </form>
      </Modal>
    </div>
  )
}
