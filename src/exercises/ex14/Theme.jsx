import { ThemeProvider, useTheme } from './ThemeContext'

function ThemedButton() {
  const { theme, name, toggleTheme } = useTheme()

  return (
    <div
      style={{
        background: theme.background,
        color: theme.foreground,
        padding: '24px',
        borderRadius: '8px',
        transition: 'all 0.2s',
      }}
    >
      <p>Current theme: <strong>{name}</strong></p>
      <button
        onClick={toggleTheme}
        style={{ background: theme.foreground, color: theme.background }}
      >
        Toggle Theme
      </button>
    </div>
  )
}

// 1. Theme switcher using useContext
function Theme() {
  return (
    <div className="card">
      <h3>1. Theme (useContext)</h3>
      <ThemeProvider>
        <ThemedButton />
      </ThemeProvider>
    </div>
  )
}

export default Theme
