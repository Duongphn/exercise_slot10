import { useEffect, useState } from 'react'

// 2. Countdown timer: counts down from initialValue to 0
function CountdownTimer({ initialValue }) {
  const [timeRemaining, setTimeRemaining] = useState(initialValue)

  useEffect(() => {
    if (timeRemaining <= 0) {
      return
    }
    const timerId = setInterval(() => {
      setTimeRemaining((prevTime) => prevTime - 1)
    }, 1000)
    return () => {
      clearInterval(timerId)
    }
  }, [timeRemaining])

  return (
    <div className="card">
      <h3>2. Countdown Timer</h3>
      <p>Time Remaining: <strong>{timeRemaining}</strong></p>
      <button onClick={() => setTimeRemaining(initialValue)}>Restart</button>
    </div>
  )
}

export default CountdownTimer
