import { useState } from 'react'

// 6. Search filter: filter a list based on the search query
const ITEMS = [
  'Apple',
  'Banana',
  'Cherry',
  'Date',
  'Elderberry',
  'Fig',
  'Grape',
  'Kiwi',
  'Lemon',
  'Mango',
]

function SearchFilter() {
  const [query, setQuery] = useState('')

  const filtered = ITEMS.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="card">
      <h3>6. Search Filter</h3>
      <input
        type="text"
        value={query}
        placeholder="Search fruits..."
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul className="list">
        {filtered.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {filtered.length === 0 && <p className="muted">No matches.</p>}
    </div>
  )
}

export default SearchFilter
