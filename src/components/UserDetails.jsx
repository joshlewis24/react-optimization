export default function UserDetails({ user }) {
const address = user.address || {}
const company = user.company || {}
return (
<div className="card">
<h3 style={{ marginTop: 0 }}>Details: {user.name}</h3>
<div className="row" style={{ alignItems: 'start' }}>
<div style={{ flex: 1 }}>
<p><strong>Username:</strong> {user.username}</p>
<p><strong>Email:</strong> {user.email}</p>
{user.phone && <p><strong>Phone:</strong> {user.phone}</p>}
{user.website && <p><strong>Website:</strong> {user.website}</p>}
</div>
<div style={{ flex: 1 }}>
{address && (
<p>
<strong>Address:</strong><br />
{address.street || ''} {address.suite || ''}<br />
{address.city || ''} {address.zipcode || ''}
</p>
)}
{company && (
<p>
<strong>Company:</strong><br />
{company.name || ''}<br />
<small className="muted">{company.catchPhrase || ''}</small>
</p>
)}
</div>
</div>
</div>
)
}