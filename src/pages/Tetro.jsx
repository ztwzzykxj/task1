import React, { useState, useEffect, useCallback } from 'react'
import './Tetro.css'

const BOARD_WIDTH = 10
const BOARD_HEIGHT = 12
const MARGIN_TOP = 20
const MARGIN_LEFT = 20
const MARGIN_RIGHT = 20
const MARGIN_BOTTOM = 100

const SHAPES = [
  { type: '2x2', cells: [[0, 0], [0, 1], [1, 0], [1, 1]] },
  { type: '2x1', cells: [[0, 0], [1, 0]] },
  { type: '1x1', cells: [[0, 0]] },
]

function Tetro() {
  const [board, setBoard] = useState(() => Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null)))
  const [activeBlock, setActiveBlock] = useState(null)
  const [blockPosition, setBlockPosition] = useState({ x: 0, y: 0 })
  const [isActive, setIsActive] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [gameLost, setGameLost] = useState(false)
  const [filledRows, setFilledRows] = useState([])

  const resetGame = () => {
    setBoard(Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null)))
    setActiveBlock(null)
    setBlockPosition({ x: 0, y: 0 })
    setIsActive(false)
    setGameWon(false)
    setGameLost(false)
    setFilledRows([])
  }

  const spawnBlock = () => {
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)]
    setActiveBlock(shape)
    setBlockPosition({ x: 0, y: 0 })
  }

  const checkRowFilled = (rowIndex, boardToCheck) => {
    return boardToCheck[rowIndex].every(cell => cell !== null)
  }

  const lockBlock = () => {
    if (!activeBlock) return

    const newBoard = board.map(row => [...row])

    activeBlock.cells.forEach(([dy, dx]) => {
      const y = blockPosition.y + dy
      const x = blockPosition.x + dx
      if (y >= 0 && y < BOARD_HEIGHT && x >= 0 && x < BOARD_WIDTH) {
        newBoard[y][x] = activeBlock.type
      }
    })

    let filledRowCount = 0
    for (let y = 0; y < BOARD_HEIGHT; y++) {
      if (checkRowFilled(y, newBoard)) {
        filledRowCount++
        for (let x = 0; x < BOARD_WIDTH; x++) {
          newBoard[y][x] = 'green'
        }
      }
    }

    if (filledRowCount >= 5) {
      setGameWon(true)
      setTimeout(() => {
        alert('Congrats!')
        resetGame()
      }, 100)
      return
    }

    let lockedAboveRow8 = false
    activeBlock.cells.forEach(([dy]) => {
      const y = blockPosition.y + dy
      if (y < 8) {
        lockedAboveRow8 = true
      }
    })
    if (lockedAboveRow8) {
      setGameLost(true)
      setTimeout(() => {
        alert('Failed')
        resetGame()
      }, 100)
      return
    }

    setBoard(newBoard)
    spawnBlock()
  }

  const moveDown = useCallback(() => {
    if (!activeBlock || gameWon || gameLost) return

    const canMove = activeBlock.cells.every(([dy, dx]) => {
      const newY = blockPosition.y + dy + 1
      return newY < BOARD_HEIGHT && board[newY][blockPosition.x + dx] === null
    })

    if (canMove) {
      setBlockPosition(prev => ({ ...prev, y: prev.y + 1 }))
    } else {
      lockBlock()
    }
  }, [activeBlock, blockPosition, board, gameWon, gameLost])

  const handleKeyDown = useCallback((e) => {
    if (!isActive || gameWon || gameLost) return
    if (!activeBlock) return

    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault()
        setBlockPosition(prev => {
          const canMove = activeBlock.cells.every(([dy, dx]) => {
            const newX = prev.x + dx - 1
            return newX >= 0 && board[prev.y + dy][newX] === null
          })
          return canMove ? { ...prev, x: prev.x - 1 } : prev
        })
        break
      case 'ArrowRight':
        e.preventDefault()
        setBlockPosition(prev => {
          const canMove = activeBlock.cells.every(([dy, dx]) => {
            const newX = prev.x + dx + 1
            return newX < BOARD_WIDTH && board[prev.y + dy][newX] === null
          })
          return canMove ? { ...prev, x: prev.x + 1 } : prev
        })
        break
      case 'ArrowDown':
        e.preventDefault()
        moveDown()
        break
      default:
        break
    }
  }, [isActive, activeBlock, blockPosition, board, gameWon, gameLost, moveDown])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (!isActive || gameWon || gameLost) return
    if (!activeBlock) {
      spawnBlock()
      return
    }
    const interval = setInterval(moveDown, 1000)
    return () => clearInterval(interval)
  }, [isActive, activeBlock, gameWon, gameLost, moveDown])

  const handleBoardClick = () => {
    if (!isActive && !gameWon && !gameLost) {
      setIsActive(true)
    }
  }

  const getCellContent = (y, x) => {
    if (!activeBlock) return null
    const isPartOfBlock = activeBlock.cells.some(([dy, dx]) => {
      return blockPosition.y + dy === y && blockPosition.x + dx === x
    })
    if (isPartOfBlock) return activeBlock.type
    return null
  }

  return (
    <div className="tetro">
      <div 
        className="tetro-board"
        onClick={handleBoardClick}
        style={{
          marginTop: `${MARGIN_TOP}px`,
          marginLeft: `${MARGIN_LEFT}px`,
          marginRight: `${MARGIN_RIGHT}px`,
          marginBottom: `${MARGIN_BOTTOM}px`,
        }}
      >
        {board.map((row, y) => (
          <div key={y} className="tetro-row">
            {row.map((cell, x) => {
              const isGreen = cell === 'green'
              const isBlock = getCellContent(y, x)
              return (
                <div 
                  key={x} 
                  className={`tetro-cell ${isGreen ? 'green' : ''} ${isBlock ? 'block' : ''}`}
                >
                  {isBlock && <div className={`block-content block-${isBlock}`}></div>}
                </div>
              )
            })}
          </div>
        ))}
      </div>
      <button className="tetro-reset" onClick={resetGame}>Reset</button>
    </div>
  )
}

export default Tetro