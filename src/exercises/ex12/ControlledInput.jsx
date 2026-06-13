import { useState } from 'react'

// 2. Controlled input: displays typed text in real-time
function ControlledInput() {
  const [text, setText] = useState('')

  return (
    <div className="card">
      <h3>2. Controlled Input Field</h3>
      <input
        type="text"
        value={text}
        placeholder="Type something..."
        onChange={(e) => setText(e.target.value)}
      />
      <p>You typed: <strong>{text}</strong></p>
    </div>
  )
}

export default ControlledInput
