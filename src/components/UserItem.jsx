import React from 'react'


function UserItemBase({ user, onSelect }) {
return (
<li onClick={() => onSelect(user)}>
<div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
<div>
<strong>{user.name}</strong>
<div><small className="muted">@{user.username} · {user.email}</small></div>
</div>
<span className="badge">ID {user.id}</span>
</div>
</li>
)
}


// Avoid re-renders when props don’t change
export const UserItem = React.memo(UserItemBase)