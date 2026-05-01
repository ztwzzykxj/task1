import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <img src="/logo.png" alt="Logo" className="logo" onError={(e) => e.target.style.display = 'none'} />
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/blanko">Blanko</Link>
        <Link to="/slido">Slido</Link>
        <Link to="/tetro">Tetro</Link>
      </nav>
    </header>
  );
}

export default Header;