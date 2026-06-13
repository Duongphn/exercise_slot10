import { createContext, useContext, useState } from 'react'

const themes = {
  light: {
    foreground: '#000000',
    background: '#eeeeee',
  },
  dark: {
    foreground: '#ffffff',
    background: '#61dafb',
  },
}

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [current, setCurrent] = useState('light')

  const toggleTheme = () => {
    setCurrent((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const value = {
    theme: themes[current],
    name: current,
    toggleTheme,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
