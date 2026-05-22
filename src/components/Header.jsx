import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../contexts/ThemeContext';
import { AuthContext } from '../contexts/AuthContext'; // Vamos usar o nome do usuário no menu!

export default function Header() {
  const { tema, alternarTema } = useContext(ThemeContext);
  const { usuario, logout } = useContext(AuthContext); // Consumimos a autenticação

  return (
    <header className="header">
      <Link to="/" className="header-brand">🎬 MeuCineClube</Link>
      
      <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/">Home</Link>
        {/* Só mostra o link de Favoritos se a pessoa estiver logada */}
        {usuario && <Link to="/favoritos">Favoritos</Link>}
        
        {/* Lógica condicional: Se estiver logado, exibe "Olá, Nome" e botão Sair. Se não, exibe Login */}
        {usuario ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem' }}>
            <span style={{ fontWeight: 'bold' }}>Olá, {usuario.nome}</span>
            <button onClick={logout} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}>
              Sair
            </button>
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>
            Login
          </Link>
        )}
        
        <button 
          onClick={alternarTema} 
          className="btn btn-secondary"
          style={{ padding: '0.4rem 0.8rem', fontSize: '1rem', borderRadius: '20px' }}
          title="Alternar Tema"
        >
          {tema === 'claro' ? '🌙' : '☀️'}
        </button>
      </nav>
    </header>
  );
}
