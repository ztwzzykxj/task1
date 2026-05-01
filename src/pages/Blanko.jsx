import React, { useState, useEffect } from 'react'
import './Blanko.css'

const strs = [
  'the fat cats',
  'larger frogs',
  'banana cakes',
  'unsw vs usyd',
  'french toast',
  'hawaii pizza',
  'barack obama',
]

function Blanko() {
  const [chars, setChars] = useState([])
  const [inputs, setInputs] = useState(['', '', ''])
  const [correctCount, setCorrectCount] = useState(0)

  const startNewGame = () => {
    const randomStr = strs[Math.floor(Math.random() * strs.length)]
    const allChars = randomStr.split('')
    
    const nonSpaceIndices = allChars
      .map((c, i) => (c !== ' ' ? i : -1))
      .filter(i => i !== -1)
    
    const shuffled = nonSpaceIndices.sort(() => Math.random() - 0.5)
    const inputIndices = shuffled.slice(0, 3)
    
    const newChars = allChars.map((c, i) => {
      if (inputIndices.includes(i)) {
        return { char: c, isInput: true, inputIndex: inputIndices.indexOf(i) }
      }
      return { char: c, isInput: false }
    })
    
    setChars(newChars)
    setInputs(['', '', ''])
    setCorrectCount(0)
  }

  useEffect(() => {
    startNewGame()
  }, [])

  useEffect(() => {
    if (correctCount === 3) {
      setTimeout(() => {
        alert('Correct!')
        const current = parseInt(localStorage.getItem('gamesWon') || '0', 10)
        localStorage.setItem('gamesWon', (current + 1).toString())
        startNewGame()
      }, 100)
    }
  }, [correctCount])

  const handleInputChange = (inputIndex, value) => {
    const newInputs = [...inputs]
    newInputs[inputIndex] = value.toUpperCase()
    setInputs(newInputs)

    if (value.length === 1) {
      const inputChar = chars.find(c => c.isInput && c.inputIndex === inputIndex)
      if (inputChar && value.toUpperCase() === inputChar.char.toUpperCase()) {
        setCorrectCount(prev => prev + 1)
      }
    }
  }

  return (
    <div className="blanko">
      <div className="blanko-grid">
        {chars.map((item, index) => (
          <div key={index} className="blanko-box">
            {item.isInput ? (
              <input
                type="text"
                maxLength={1}
                value={inputs[item.inputIndex]}
                onChange={(e) => handleInputChange(item.inputIndex, e.target.value)}
                className="blanko-input"
              />
            ) : (
              <span>{item.char === ' ' ? '\u00A0' : item.char}</span>
            )}
          </div>
        ))}
      </div>
      <button className="blanko-reset" onClick={startNewGame}>Reset</button>
    </div>
  )
}

export default Blanko