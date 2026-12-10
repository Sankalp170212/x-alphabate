import { useCallback, useEffect, useState } from 'react'
import './App.css'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

function App() {
  const [text, setText] = useState('')
  const [activeKey, setActiveKey] = useState<string | null>(null)

  const handleLetterInput = useCallback((letter: string) => {
    setText((prev) => prev + letter)
    setActiveKey(letter)
  }, [])

  const handleBackspace = useCallback(() => {
    setText((prev) => prev.slice(0, -1))
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return
      }

      if (event.key === 'Backspace') {
        event.preventDefault()
        handleBackspace()
        return
      }

      if (/^[a-zA-Z]$/.test(event.key)) {
        handleLetterInput(event.key.toUpperCase())
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleBackspace, handleLetterInput])

  return (
    <main className="app-card">
      <header className="app-header">
        <h1 className="app-title">Alphabet Buttons</h1>
        <p className="app-subtitle">
          Click letters (or use your keyboard) to build text.
        </p>
      </header>

      <div className="output" aria-live="polite" aria-label="Built text">
        {text}
      </div>

      <div className="controls-row">
        <button
          type="button"
          className="backspace-btn"
          onClick={handleBackspace}
        >
          Backspace
        </button>
      </div>

      <div className="keyboard" role="group" aria-label="Alphabet buttons">
        {ALPHABET.map((letter) => (
          <button
            key={letter}
            type="button"
            className={`key${activeKey === letter ? ' active' : ''}`}
            onClick={() => handleLetterInput(letter)}
          >
            {letter}
          </button>
        ))}
      </div>
    </main>
  )
}

export default App
