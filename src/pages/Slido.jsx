import React, { useState, useEffect, useCallback } from 'react'
import './Slido.css'

const GRID_SIZE = 3
const CELL_SIZE = 150

function Slido() {
  const [grid, setGrid] = useState([])
  const [isActive, setIsActive] = useState(false)
  const [isSolved, setIsSolved] = useState(false)
  const [isMoving, setIsMoving] = useState(false)

  const getInitialGrid = () => {
    const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8]
    for (let i = numbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [numbers[i], numbers[j]] = [numbers[j], numbers[i]]
    }
    let shuffled = numbers
    while (shuffled.every((n, i) => n === i)) {
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }
    }
    return shuffled
  }

  const startGame = () => {
    setGrid(getInitialGrid())
    setIsActive(false)
    setIsSolved(false)
    setIsMoving(false)
  }

  useEffect(() => {
    startGame()
  }, [])

  const checkSolved = (newGrid) => {
    return newGrid.every((n, i) => n === i)
  }

  const moveCell = (index) => {
    if (isSolved || isMoving) return
    if (!isActive) {
      setIsActive(true)
    }

    const blankIndex = grid.indexOf(8)
    const blankRow = Math.floor(blankIndex / GRID_SIZE)
    const blankCol = blankIndex % GRID_SIZE
    const cellRow = Math.floor(index / GRID_SIZE)
    const cellCol = index % GRID_SIZE

    const isAdjacent = 
      (Math.abs(blankRow - cellRow) === 1 && blankCol === cellCol) ||
      (Math.abs(blankCol - cellCol) === 1 && blankRow === cellRow)

    if (!isAdjacent) return

    const newGrid = [...grid]
    ;[newGrid[index], newGrid[blankIndex]] = [newGrid[blankIndex], newGrid[index]]
    setGrid(newGrid)
    setIsMoving(true)
    setTimeout(() => setIsMoving(false), 100)

    if (checkSolved(newGrid)) {
      setIsSolved(true)
      setTimeout(() => {
        alert('Correct!')
        const current = parseInt(localStorage.getItem('gamesWon') || '0', 10)
        localStorage.setItem('gamesWon', (current + 1).toString())
        startGame()
      }, 100)
    }
  }

  const handleKeyDown = useCallback((e) => {
    if (isSolved || isMoving) return
    if (!isActive) {
      setIsActive(true)
    }

    const blankIndex = grid.indexOf(8)
    const blankRow = Math.floor(blankIndex / GRID_SIZE)
    const blankCol = blankIndex % GRID_SIZE
    let targetIndex = -1

    switch (e.key) {
      case 'ArrowLeft':
        if (blankCol < GRID_SIZE - 1) targetIndex = blankIndex + 1
        break
      case 'ArrowRight':
        if (blankCol > 0) targetIndex = blankIndex - 1
        break
      case 'ArrowUp':
        if (blankRow < GRID_SIZE - 1) targetIndex = blankIndex + GRID_SIZE
        break
      case 'ArrowDown':
        if (blankRow > 0) targetIndex = blankIndex - GRID_SIZE
        break
      default:
        return
    }
    e.preventDefault()
    if (targetIndex !== -1) {
      moveCell(targetIndex)
    }
  }, [grid, isSolved, isMoving, isActive])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const handleSolve = () => {
    setGrid([0, 1, 2, 3, 4, 5, 6, 7, 8])
    setIsSolved(true)
  }

  const getCellImage = (num) => {
    if (num === 8) return null
    return `/shrek${num + 1}.png`
  }

  return (
    <div className="slido" onClick={() => !isActive && !isSolved && setIsActive(true)}>
      <div className="slido-grid">
        {grid.map((num, index) => (
          <div
            key={index}
            className={`slido-cell ${num === 8 ? 'blank' : ''}`}
            onClick={() => moveCell(index)}
          >
            {num !== 8 && <img src={getCellImage(num)} alt={`Cell ${num + 1}`} />}
          </div>
        ))}
      </div>
      <div className="slido-buttons">
        <button 
          className="slido-solve" 
          onClick={handleSolve}
          disabled={isSolved}
        >
          Solve:
        </button>
        <button 
          className="slido-reset" 
          onClick={startGame}
          disabled={!isMoving && !isSolved}
        >
          Reset:
        </button>
      </div>
    </div>
  )
}

export default Slido