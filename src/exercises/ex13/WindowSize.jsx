import { useEffect, useState } from 'react'

// 3. Window resize listener: display current window size
function WindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div className="card">
      <h3>3. Window Resize Listener</h3>
      <p>
        Window size: <strong>{windowSize.width} x {windowSize.height}</strong>
      </p>
      <p className="muted">Resize the browser window to see it update.</p>
    </div>
  )
}

export default WindowSize
