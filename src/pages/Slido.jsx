import { useState, useEffect, useCallback } from 'react';

const SOLVED_STATE = [1, 2, 3, 4, 5, 6, 7, 8, 0];

function generateGrid() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  let shuffled;
  do {
    shuffled = [...numbers].sort(() => Math.random() - 0.5);
  } while (isSolved(shuffled));
  return shuffled;
}

function isSolved(arr) {
  return arr.every((val, idx) => val === SOLVED_STATE[idx]);
}

function Slido() {
  const [grid, setGrid] = useState(() => generateGrid());
  const [isActive, setIsActive] = useState(false);
  const [moveCount, setMoveCount] = useState(0);

  const initGame = useCallback(() => {
    setGrid(generateGrid());
    setIsActive(false);
    setMoveCount(0);
  }, []);

  useEffect(() => {
    setTimeout(() => initGame(), 0);
  }, [initGame]);

  useEffect(() => {
    if (!isActive || moveCount === 0) return;

    if (isSolved(grid)) {
      const wins = parseInt(localStorage.getItem('gamesWon') || '0', 10);
      localStorage.setItem('gamesWon', (wins + 1).toString());
      alert('Correct!');
      setTimeout(() => initGame(), 0);
    }
  }, [grid, isActive, moveCount, initGame]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isActive || isSolved(grid)) return;

      const emptyIdx = grid.indexOf(0);
      const row = Math.floor(emptyIdx / 3);
      const col = emptyIdx % 3;

      let targetIdx = -1;
      if (e.key === 'ArrowLeft' && col < 2) targetIdx = emptyIdx + 1;
      else if (e.key === 'ArrowRight' && col > 0) targetIdx = emptyIdx - 1;
      else if (e.key === 'ArrowUp' && row < 2) targetIdx = emptyIdx + 3;
      else if (e.key === 'ArrowDown' && row > 0) targetIdx = emptyIdx - 3;

      if (targetIdx >= 0) {
        const newGrid = [...grid];
        [newGrid[emptyIdx], newGrid[targetIdx]] = [newGrid[targetIdx], newGrid[emptyIdx]];
        setGrid(newGrid);
        setMoveCount(prev => prev + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [grid, isActive]);

  const handleCellClick = (idx) => {
    if (isSolved(grid)) return;

    const emptyIdx = grid.indexOf(0);
    const row = Math.floor(emptyIdx / 3);
    const col = Math.floor(emptyIdx % 3);
    const cellRow = Math.floor(idx / 3);
    const cellCol = Math.floor(idx % 3);

    const isAdjacent = (row === cellRow && Math.abs(col - cellCol) === 1) ||
                       (col === cellCol && Math.abs(row - cellRow) === 1);

    if (isAdjacent) {
      setIsActive(true);
      const newGrid = [...grid];
      [newGrid[emptyIdx], newGrid[idx]] = [newGrid[idx], newGrid[emptyIdx]];
      setGrid(newGrid);
      setMoveCount(prev => prev + 1);
    }
  };

  const handleSolve = () => {
    setGrid([...SOLVED_STATE]);
  };

  const handleReset = () => {
    initGame();
  };

  const solved = isSolved(grid);

  return (
    <div className="page">
      <div className="slido-grid" onClick={() => setIsActive(true)}>
        {grid.map((num, idx) => (
          <div
            key={idx}
            className={`slido-cell ${num === 0 ? 'empty' : ''}`}
            style={num !== 0 ? { backgroundImage: `url(/${num}.png)` } : {}}
            onClick={() => handleCellClick(idx)}
          />
        ))}
      </div>
      <div className="slido-buttons">
        <button
          className="slido-btn"
          onClick={handleSolve}
          disabled={solved}
        >
          Solve
        </button>
        <button
          className="slido-btn"
          onClick={handleReset}
          disabled={moveCount === 0 && !solved}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Slido;
