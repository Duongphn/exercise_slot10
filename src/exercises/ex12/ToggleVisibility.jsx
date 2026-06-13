import { useState } from 'react'

// 3. Toggle visibility: text hidden initially, button label switches
function ToggleVisibility() {
  const [visible, setVisible] = useState(false)

  return (
    <div className="card">
      <h3>3. Toggle Visibility</h3>
      <button onClick={() => setVisible((v) => !v)}>
        {visible ? 'Hide' : 'Show'}
      </button>
      {visible && <p>Now you can see this hidden text!</p>}
    </div>
  )
}

export default ToggleVisibility
