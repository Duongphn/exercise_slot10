import { useState } from 'react'

// 5. Color switcher: change a div's background via a dropdown
const COLORS = ['red', 'blue', 'green', 'yellow']

function ColorSwitcher() {
  const [color, setColor] = useState('red')

  return (
    <div className="card">
      <h3>5. Color Switcher</h3>
      <select value={color} onChange={(e) => setColor(e.target.value)}>
        {COLORS.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <div
        className="color-box"
        style={{ backgroundColor: color }}
      >
        {color}
      </div>
    </div>
  )
}

export default ColorSwitcher
