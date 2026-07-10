import { useState } from 'react'

function App() {
  const [input, setInput] = useState('')
  const [words, setWords] = useState([])

  const handleSubmit = (e) => {
  if (e.key === 'Enter') {
    setWords([...words, input])
    setInput('')
  }
}

  return (
    <div>
      <h1>Palabras Encadenadas</h1>

      <input
        type="text"
        placeholder="Ingresá una palabra"
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleSubmit}
      />
      <ul>
        {words.map((word, index) => (
          <li key={index}>{word}</li>
          ))}
      </ul>
    </div>
  )
}

export default App