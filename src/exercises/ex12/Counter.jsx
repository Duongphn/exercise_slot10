import { useState } from 'react'

// 1. Simple counter: increments by 1 each click
function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <h3>1. Counter</h3>
      <p>Current number: <strong>{count}</strong></p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  )
}

export default Counter
