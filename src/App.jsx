import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Blanko from './pages/Blanko'
import Slido from './pages/Slido'
import Tetro from './pages/Tetro'
import './Layout.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <img src="/logo.png" alt="Logo" className="logo" />
          <nav className="nav">
            <Link to="/"><span className="full-text">Home</span><span className="short-text">H</span></Link>
            <Link to="/blanko"><span className="full-text">Blanko</span><span className="short-text">B</span></Link>
            <Link to="/slido"><span className="full-text">Slido</span><span className="short-text">S</span></Link>
            <Link to="/tetro"><span className="full-text">Tetro</span><span className="short-text">T</span></Link>
          </nav>
        </header>
        <main className="main-body">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/blanko" element={<Blanko />} />
            <Route path="/slido" element={<Slido />} />
            <Route path="/tetro" element={<Tetro />} />
          </Routes>
        </main>
        <footer className="footer"></footer>
      </div>
    </BrowserRouter>
  )
}

export default App