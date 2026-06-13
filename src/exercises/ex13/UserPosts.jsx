import { useEffect, useState } from 'react'

// 1. Data fetching: fetch a user's profile + their posts.
// Refetches everything whenever the selected userId changes.
function UserPosts({ userId }) {
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        // fetch the user profile and their posts in parallel
        const [userRes, postsRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
          fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`),
        ])

        if (!userRes.ok || !postsRes.ok) {
          throw new Error('Failed to fetch data')
        }

        const userData = await userRes.json()
        const postsData = await postsRes.json()

        if (active) {
          setUser(userData)
          setPosts(postsData)
        }
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchData()
    return () => {
      active = false
    }
  }, [userId])

  if (loading) return <p className="muted">Loading...</p>
  if (error) return <p className="error-message">Error: {error}</p>

  return (
    <div>
      {user && (
        <div className="user-profile">
          <strong>{user.name}</strong> (@{user.username})
          <p className="muted small">
            ✉ {user.email} · ☎ {user.phone}
            <br />
            🏢 {user.company.name}
          </p>
          <p className="muted small">{posts.length} bài viết</p>
        </div>
      )}
      <div className="scroll">
        {posts.map((post) => (
          <div key={post.id} className="post">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function DataFetching() {
  const [userId, setUserId] = useState(1)

  return (
    <div className="card">
      <h3>1. Data Fetching (UserPosts)</h3>
      <div className="row">
        <label>Chọn User: </label>
        <select
          value={userId}
          onChange={(e) => setUserId(Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>
      </div>
      <UserPosts userId={userId} />
    </div>
  )
}

export default DataFetching
