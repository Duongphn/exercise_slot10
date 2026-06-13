import CounterReducer from './CounterReducer'
import QuestionBank from './QuestionBank'

// Exercise 15: useReducer hook
function Exercise15() {
  return (
    <div>
      <h2>Exercise 15 — useReducer</h2>
      <div className="grid">
        <CounterReducer />
        <QuestionBank />
      </div>
    </div>
  )
}

export default Exercise15
