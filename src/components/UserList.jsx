import React, { useMemo } from 'react'
import { UserItem } from './UserItem'


export default function UserList({ users, search, page, pageSize, onSelect }) {
// useMemo to avoid expensive filter/slice per render
const filtered = useMemo(() => {
const q = (search || '').toLowerCase()
if (!q) return users
return users.filter(u =>
u.name.toLowerCase().includes(q) ||
u.username.toLowerCase().includes(q) ||
u.email.toLowerCase().includes(q)
)
}, [users, search])


const total = filtered.length
const totalPages = Math.max(1, Math.ceil(total / pageSize))
const currentPage = Math.min(page, totalPages)


const paginated = useMemo(() => {
const start = (currentPage - 1) * pageSize
return filtered.slice(start, start + pageSize)
}, [filtered, currentPage, pageSize])


return (
<div className="card">
<div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
<h3 style={{ margin: 0 }}>Users ({total})</h3>
<small className="muted">Page {currentPage} / {totalPages}</small>
</div>
<ul>
{paginated.map(u => (
<UserItem key={u.id} user={u} onSelect={onSelect} />
))}
{paginated.length === 0 && <li><em>No users found.</em></li>}
</ul>
</div>
)
}