import { useEffect, useState } from 'react'

// 4. Form input validation: validate whenever the value changes
function ValidatedInput({ validationFunction, errorMessage }) {
  const [value, setValue] = useState('')
  const [isValid, setIsValid] = useState(true)

  useEffect(() => {
    setIsValid(validationFunction(value))
  }, [value, validationFunction])

  return (
    <div className="card">
      <h3>4. Form Input Validation</h3>
      <input
        type="text"
        value={value}
        placeholder="Enter a valid email..."
        onChange={(e) => setValue(e.target.value)}
        className={isValid ? '' : 'error'}
      />
      {!isValid && <p className="error-message">{errorMessage}</p>}
    </div>
  )
}

function ValidatedInputDemo() {
  // simple email validation; empty value is treated as valid
  const isEmail = (val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)

  return (
    <ValidatedInput
      validationFunction={isEmail}
      errorMessage="Please enter a valid email address."
    />
  )
}

export default ValidatedInputDemo
