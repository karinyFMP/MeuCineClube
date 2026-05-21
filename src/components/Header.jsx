import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../contexts/ThemeContext'; // Importamos o contexto criado

export default function Header() {
  // Consumimos os valores do nosso contexto global usando o hook useContext
  const { tema, alternarTema } = useContext(ThemeContext);

  return (
    <header style={{ 
      // Ajuste sutil na cor do header baseado no tema (opcional)
      background: tema === 'escuro' ? '#111' : '#1a1a1a', 
      padding: '1rem 2rem', 
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h2 style={{ margin: 0 }}>🎬 MeuCineClube</h2>
      <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/favoritos" style={{ color: 'white', textDecoration: 'none' }}>Favoritos</Link>
        <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
        
        {/* Botão que chama a função de alternar tema e muda o texto dinamicamente */}
        <button 
          onClick={alternarTema} 
          style={{ 
            cursor: 'pointer', 
            padding: '0.5rem 1rem', 
            borderRadius: '4px',
            border: 'none',
            background: tema === 'claro' ? '#333' : '#f9f9f9',
            color: tema === 'claro' ? 'white' : '#333',
            fontWeight: 'bold'
          }}
        >
          {tema === 'claro' ? '🌙 Modo Escuro' : '☀️ Modo Claro'}
        </button>
      </nav>
    </header>
  );
}
