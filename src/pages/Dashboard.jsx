import { useEffect, useState } from 'react';

function Dashboard() {
  const [gamesWon, setGamesWon] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('gamesWon');
    if (stored !== null) {
      setGamesWon(parseInt(stored, 10));
    } else {
      fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json')
        .then(res => res.json())
        .then(data => {
          setGamesWon(data.score);
          localStorage.setItem('gamesWon', data.score.toString());
        })
        .catch(() => {
          setGamesWon(0);
          localStorage.setItem('gamesWon', '0');
        });
    }
  }, []);

  const handleReset = () => {
    fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json')
      .then(res => res.json())
      .then(data => {
        setGamesWon(data.score);
        localStorage.setItem('gamesWon', data.score.toString());
      })
      .catch(() => {
        setGamesWon(0);
        localStorage.setItem('gamesWon', '0');
      });
  };

  return (
    <div className="page">
      <p className="dashboard-text">Please choose an option from the navbar.</p>
      <p className="games-won">
        Games won: {gamesWon} (<button className="reset-btn" onClick={handleReset}>reset</button>)
      </p>
    </div>
  );
}

export default Dashboard;