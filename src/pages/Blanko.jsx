import { useState, useEffect, useCallback } from 'react';

const strs = [
  'the fat cats',
  'larger frogs',
  'banana cakes',
  'unsw vs usyd',
  'french toast',
  'hawaii pizza',
  'barack obama',
];

function generateBoxes() {
  const str = strs[Math.floor(Math.random() * strs.length)];
  const chars = str.split('');
  
  const nonSpaceIndices = chars.map((c, i) => c !== ' ' ? i : -1).filter(i => i !== -1);
  const shuffled = nonSpaceIndices.sort(() => Math.random() - 0.5).slice(0, 3).sort((a, b) => a - b);
  
  return chars.map((char, i) => {
    if (shuffled.includes(i)) {
      return { type: 'input', original: char, index: shuffled.indexOf(i) };
    }
    return { type: 'text', value: char };
  });
}

function Blanko() {
  const [boxes, setBoxes] = useState(() => generateBoxes());
  const [inputValues, setInputValues] = useState(['', '', '']);
  const [correctCount, setCorrectCount] = useState(0);

  const initGame = useCallback(() => {
    setBoxes(generateBoxes());
    setInputValues(['', '', '']);
    setCorrectCount(0);
  }, []);

  useEffect(() => {
    setTimeout(() => initGame(), 0);
  }, [initGame]);

  const handleInput = (inputIndex, value) => {
    if (value.length > 1) return;
    const newValues = [...inputValues];
    newValues[inputIndex] = value.toLowerCase();
    setInputValues(newValues);

    if (value !== '') {
      const newCount = correctCount + 1;
      setCorrectCount(newCount);

      if (newCount === 3) {
        const allCorrect = boxes.every(box => {
          if (box.type === 'input') {
            return newValues[box.index].toLowerCase() === box.original.toLowerCase();
          }
          return true;
        });

        if (allCorrect) {
          const currentWins = parseInt(localStorage.getItem('gamesWon') || '0', 10);
          localStorage.setItem('gamesWon', (currentWins + 1).toString());
          alert('Correct!');
          initGame();
        } else {
          initGame();
        }
      }
    }
  };

  const handleReset = () => {
    initGame();
  };

  return (
    <div className="page">
      <div className="blanko-container">
        {boxes.map((box, i) => (
          <div key={i} className="blanko-box">
            {box.type === 'input' ? (
              <input
                type="text"
                maxLength={1}
                value={inputValues[box.index]}
                onChange={(e) => handleInput(box.index, e.target.value)}
              />
            ) : (
              box.value
            )}
          </div>
        ))}
      </div>
      <button className="blanko-reset-btn" onClick={handleReset}>Reset</button>
    </div>
  );
}

export default Blanko;
