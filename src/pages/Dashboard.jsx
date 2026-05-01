import React, { useState, useEffect } from 'react'
import './Dashboard.css'

function Dashboard() {
  const [gamesWon, setGamesWon] = useState(0)

  useEffect(() => {
    const stored = localStorage.getItem('gamesWon')
    if (stored !== null) {
      setGamesWon(parseInt(stored, 10))
    } else {
      fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json')
        .then(res => res.json())
        .then(data => {
          setGamesWon(data.score)
          localStorage.setItem('gamesWon', data.score.toString())
        })
        .catch(() => {
          setGamesWon(5)
          localStorage.setItem('gamesWon', '5')
        })
    }
  }, [])

  const handleReset = () => {
    fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json')
      .then(res => res.json())
      .then(data => {
        setGamesWon(data.score)
        localStorage.setItem('gamesWon', data.score.toString())
      })
      .catch(() => {
        setGamesWon(5)
        localStorage.setItem('gamesWon', '5')
      })
  }

  return (
    <div className="dashboard">
      <p className="dashboard-title">Please choose an option from the navbar.</p>
      <p className="dashboard-score">Games won: {gamesWon} <button onClick={handleReset}>(reset)</button></p>
    </div>
  )
}

export default Dashboard