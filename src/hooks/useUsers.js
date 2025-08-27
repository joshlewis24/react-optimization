import useSWR from 'swr'
import { fetcher } from '../utils/fetcher'


const USERS_URL = 'https://jsonplaceholder.typicode.com/users'


export function useUsers() {
const { data, error, isLoading, mutate } = useSWR(USERS_URL, fetcher, {
revalidateOnFocus: false,
dedupingInterval: 10_000,
keepPreviousData: true,
})


const addUserOptimistic = async (newUser) => {
const optimistic = [...(data || []), newUser]
// Optimistic UI update
await mutate(optimistic, { revalidate: false })


// (Optional) Persist to API – JSONPlaceholder won’t save, but we mimic POST
try {
await fetch(USERS_URL, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(newUser),
})
// Revalidate to sync
await mutate()
} catch (e) {
// Rollback on error (demo only)
await mutate()
}
}


return { users: data || [], error, isLoading, mutate, addUserOptimistic }
}