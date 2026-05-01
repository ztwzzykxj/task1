import { useState, useEffect, useCallback, useRef } from 'react';

const SHAPES = [
  { type: '2x2', cells: [[0, 0], [0, 1], [1, 0], [1, 1]] },
  { type: '2x1', cells: [[0, 0], [1, 0]] },
  { type: '1x1', cells: [[0, 0]] },
];

const ROWS = 12;
const COLS = 10;
const WIN_LINES = 5;

function Tetro() {
  const [board, setBoard] = useState(() =>
    Array(ROWS).fill(null).map(() => Array(COLS).fill(null))
  );
  const [currentShape, setCurrentShape] = useState(null);
  const [currentPos, setCurrentPos] = useState({ row: 0, col: 0 });
  const [isActive, setIsActive] = useState(false);
  const [clearedRows, setClearedRows] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const intervalRef = useRef(null);

  const spawnBlock = useCallback(() => {
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    setCurrentShape(shape);
    setCurrentPos({ row: 0, col: 0 });
  }, []);

  const lockBlock = useCallback(() => {
    if (!currentShape) return;

    const newBoard = board.map(row => [...row]);
    let locked = false;
    let lockedAboveRow8 = false;

    for (const [dr, dc] of currentShape.cells) {
      const row = currentPos.row + dr;
      const col = currentPos.col + dc;
      if (row >= 0 && row < ROWS && col >= 0 && col < COLS) {
        newBoard[row][col] = 'filled';
        if (row < 8) lockedAboveRow8 = true;
      }
    }

    if (lockedAboveRow8) {
      setGameOver(true);
      alert('Failed');
      setTimeout(() => {
        setBoard(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
        setCurrentShape(null);
        setIsActive(false);
        setClearedRows(0);
        setGameOver(false);
      }, 100);
      return;
    }

    const fullRows = [];
    for (let r = 0; r < ROWS; r++) {
      if (newBoard[r].every(cell => cell !== null)) {
        fullRows.push(r);
      }
    }

    if (fullRows.length > 0) {
      for (const r of fullRows) {
        for (let c = 0; c < COLS; c++) {
          newBoard[r][c] = 'cleared';
        }
      }
      const newCleared = clearedRows + fullRows.length;
      setClearedRows(newCleared);

      if (newCleared >= WIN_LINES) {
        const wins = parseInt(localStorage.getItem('gamesWon') || '0', 10);
        localStorage.setItem('gamesWon', (wins + 1).toString());
        setGameOver(true);
        alert('Congrats!');
        setTimeout(() => {
          setBoard(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
          setCurrentShape(null);
          setIsActive(false);
          setClearedRows(0);
          setGameOver(false);
        }, 100);
        return;
      }
    }

    setBoard(newBoard);
    spawnBlock();
  }, [board, currentShape, currentPos, clearedRows, spawnBlock]);

  const moveDown = useCallback(() => {
    if (!currentShape || gameOver) return;

    const newRow = currentPos.row + 1;
    let canMove = true;

    for (const [dr, dc] of currentShape.cells) {
      const row = newRow + dr;
      const col = currentPos.col + dc;
      if (row >= ROWS || (board[row] && board[row][col] !== null)) {
        canMove = false;
        break;
      }
    }

    if (canMove) {
      setCurrentPos(prev => ({ ...prev, row: newRow }));
    } else {
      lockBlock();
    }
  }, [currentShape, currentPos, board, lockBlock, gameOver]);

  useEffect(() => {
    if (isActive && currentShape && !gameOver) {
      intervalRef.current = setInterval(moveDown, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, currentShape, moveDown, gameOver]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isActive || !currentShape || gameOver) return;

      if (e.key === 'ArrowLeft') {
        let canMove = true;
        for (const [dr, dc] of currentShape.cells) {
          const col = currentPos.col + dc - 1;
          const row = currentPos.row + dr;
          if (col < 0 || (board[row] && board[row][col] !== null)) {
            canMove = false;
            break;
          }
        }
        if (canMove) setCurrentPos(prev => ({ ...prev, col: prev.col - 1 }));
      } else if (e.key === 'ArrowRight') {
        let canMove = true;
        for (const [dr, dc] of currentShape.cells) {
          const col = currentPos.col + dc + 1;
          const row = currentPos.row + dr;
          if (col >= COLS || (board[row] && board[row][col] !== null)) {
            canMove = false;
            break;
          }
        }
        if (canMove) setCurrentPos(prev => ({ ...prev, col: prev.col + 1 }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, currentShape, currentPos, board, gameOver]);

  const handleBoardClick = () => {
    if (!isActive && !gameOver) {
      setIsActive(true);
      spawnBlock();
    }
  };

  const handleReset = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setBoard(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
    setCurrentShape(null);
    setIsActive(false);
    setClearedRows(0);
    setGameOver(false);
  };

  const renderBoard = () => {
    const displayBoard = board.map(row => [...row]);

    if (currentShape) {
      for (const [dr, dc] of currentShape.cells) {
        const row = currentPos.row + dr;
        const col = currentPos.col + dc;
        if (row >= 0 && row < ROWS && col >= 0 && col < COLS) {
          displayBoard[row][col] = 'current';
        }
      }
    }

    return displayBoard;
  };

  return (
    <div className="tetro-container">
      <div className="tetro-board" onClick={handleBoardClick}>
        {renderBoard().flat().map((cell, idx) => (
          <div
            key={idx}
            className={`tetro-cell ${
              cell === 'filled' ? 'filled' :
              cell === 'cleared' ? 'cleared' :
              cell === 'current' ? 'filled' : ''
            }`}
          />
        ))}
      </div>
      <div className="tetro-controls">
        <button className="tetro-btn" onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default Tetro;