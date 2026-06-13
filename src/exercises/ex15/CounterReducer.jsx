import { useReducer } from 'react'

// 1. Counter managed with useReducer
function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1
    case 'DECREMENT':
      return state - 1
    case 'RESET':
      return 0
    default:
      return state
  }
}

function CounterReducer() {
  const [count, dispatch] = useReducer(counterReducer, 0)

  return (
    <div className="card">
      <h3>1. Counter (useReducer)</h3>
      <p>Count: <strong>{count}</strong></p>
      <div className="row">
        <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
        <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
        <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      </div>
    </div>
  )
}

export default CounterReducer
