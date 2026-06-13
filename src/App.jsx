import { useState } from 'react'
import Exercise12 from './exercises/ex12/Exercise12'
import Exercise13 from './exercises/ex13/Exercise13'
import Exercise14 from './exercises/ex14/Exercise14'
import Exercise15 from './exercises/ex15/Exercise15'
import './App.css'

const TABS = [
  { id: 12, label: '12 · useState', Component: Exercise12 },
  { id: 13, label: '13 · useEffect', Component: Exercise13 },
  { id: 14, label: '14 · useContext', Component: Exercise14 },
  { id: 15, label: '15 · useReducer', Component: Exercise15 },
]

function App() {
  const [active, setActive] = useState(12)
  const Active = TABS.find((t) => t.id === active).Component

  return (
    <div className="app">
      <header>
        <h1>React Hooks — Exercises 12–15</h1>
        <nav className="tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={active === tab.id ? 'tab active' : 'tab'}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>
      <main>
        <Active />
      </main>
    </div>
  )
}

export default App
