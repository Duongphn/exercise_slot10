import DataFetching from './UserPosts'
import CountdownTimer from './CountdownTimer'
import WindowSize from './WindowSize'
import ValidatedInputDemo from './ValidatedInput'

// Exercise 13: useEffect hook
function Exercise13() {
  return (
    <div>
      <h2>Exercise 13 — useEffect</h2>
      <div className="grid">
        <DataFetching />
        <CountdownTimer initialValue={10} />
        <WindowSize />
        <ValidatedInputDemo />
      </div>
    </div>
  )
}

export default Exercise13
