import { useForm } from 'react-hook-form'


export default function AddUserForm({ onAdd }) {
const { register, handleSubmit, reset } = useForm()


const onSubmit = (data) => {
const user = {
id: Date.now(),
name: data.name,
email: data.email,
username: data.username,
}
onAdd(user)
reset()
}


return (
<div className="card">
<h3 style={{ marginTop: 0 }}>Add User</h3>
<form className="row" onSubmit={handleSubmit(onSubmit)}>
<input className="input" placeholder="Name" {...register('name', { required: true })} />
<input className="input" placeholder="Email" type="email" {...register('email', { required: true })} />
<input className="input" placeholder="Username" {...register('username', { required: true })} />
<button className="button primary" type="submit">Add</button>
</form>
<small className="muted">Uses react-hook-form to minimize re-renders.</small>
</div>
)
}