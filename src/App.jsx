// src/App.jsx
import React, { useCallback, useMemo, Suspense, useState } from 'react'
import './styles.css'
import { useUsers } from './hooks/useUsers'

// Lazy load heavy/secondary components
const AddUserForm = React.lazy(() => import('./components/AddUserForm'))
const UserDetails = React.lazy(() => import('./components/UserDetails'))
import UserList from './components/UserList'

export default function App() {
  const { users, isLoading, error, addUserOptimistic } = useUsers()

  const [selected, setSelected] = useState(null)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 6

  // Stable handlers to avoid unnecessary re-renders
  const handleSelect = useCallback((u) => setSelected(u), [])
  const handleAdd = useCallback((u) => addUserOptimistic(u), [addUserOptimistic])

  // Total filtered count
  const totalFiltered = useMemo(() => {
    const q = search.toLowerCase()
    return users.filter(u =>
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.username.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    ).length
  }, [users, search])

  // Reset to page 1 when search changes
  React.useEffect(() => { setPage(1) }, [search])

  if (error) return <div className="container">Failed to load users.</div>

  return (
    <div className="container">
      <h1>Optimized User Dashboard</h1>

      {/* Search Bar */}
      <div className="row" style={{ alignItems: 'center', marginBottom: 12 }}>
        <input
          className="input"
          placeholder="Search by name, username, email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="badge">Total: {totalFiltered}</div>
      </div>

      <div className="grid">
        {/* Left Column */}
        <div>
          {isLoading ? (
            <div className="card">Loading users…</div>
          ) : (
            <UserList
              users={users}
              search={search}
              page={page}
              pageSize={pageSize}
              onSelect={handleSelect}
            />
          )}

          {/* Pagination */}
          <div className="card" style={{ marginTop: 12 }}>
            <div className="pagination">
              <button className="button" onClick={() => setPage(p => Math.max(1, p - 1))}>
                Prev
              </button>
              <span>Page {page}</span>
              <button className="button" onClick={() => setPage(p => p + 1)}>
                Next
              </button>
            </div>
          </div>

          {/* Add User Form */}
          <Suspense fallback={<div className="card">Loading form…</div>}>
            <AddUserForm onAdd={handleAdd} />
          </Suspense>
        </div>

        {/* Right Column - User Details */}
        <div>
          <Suspense fallback={<div className="card">Select a user to view details…</div>}>
            {selected ? (
              <UserDetails user={selected} />
            ) : (
              <div className="card"><em>No user selected.</em></div>
            )}
          </Suspense>
        </div>
      </div>

      <small className="muted">
        Uses SWR for fetching/caching; react-hook-form for the form; React.lazy/Suspense for code-splitting;
        useMemo for search/pagination; useCallback for stable handlers; React.memo in list items.
      </small>
    </div>
  )
}
