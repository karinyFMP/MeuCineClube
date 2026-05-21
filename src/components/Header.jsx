import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ 
      background: '#1a1a1a', 
      padding: '1rem 2rem', 
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h2 style={{ margin: 0 }}>🎬 MeuCineClube</h2>
      <nav style={{ display: 'flex', gap: '1.5rem' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/favoritos" style={{ color: 'white', textDecoration: 'none' }}>Favoritos</Link>
        <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
      </nav>
    </header>
  );
}
