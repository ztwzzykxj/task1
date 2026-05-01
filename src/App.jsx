import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Blanko from './pages/Blanko';
import Slido from './pages/Slido';
import Tetro from './pages/Tetro';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <main className="main-body">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/blanko" element={<Blanko />} />
            <Route path="/slido" element={<Slido />} />
            <Route path="/tetro" element={<Tetro />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;