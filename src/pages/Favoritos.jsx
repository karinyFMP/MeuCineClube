import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritosContext } from '../contexts/FavoritosContext';

export default function Favoritos() {
  // Consumimos o nosso contexto de favoritos
  const { favoritos, removerFavorito } = useContext(FavoritosContext);

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Meus Favoritos ❤️</h1>

      {/* Renderização condicional para avisar caso a lista esteja vazia */}
      {favoritos.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Você ainda não tem nenhum filme favorito.</p>
          <Link to="/" style={{ color: '#e50914', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem' }}>
            Explorar filmes
          </Link>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
          gap: '2rem' 
        }}>
          {favoritos.map((filme) => (
            <div key={filme.id} style={{ 
              border: '1px solid #ccc', 
              borderRadius: '8px',
              overflow: 'hidden',
              textAlign: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              {/* O link envolve apenas a imagem e título */}
              <Link to={`/filme/${filme.id}`} style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
                <img 
                  src={filme.poster} 
                  alt={filme.titulo} 
                  style={{ width: '100%', display: 'block', height: 'auto' }} 
                />
                <h3 style={{ padding: '1rem', margin: 0, fontSize: '1.2rem' }}>
                  {filme.titulo}
                </h3>
              </Link>
              
              {/* Botão independente para remover direto da lista */}
              <button 
                onClick={() => removerFavorito(filme.id)}
                style={{ 
                  width: '100%',
                  padding: '0.75rem', 
                  background: '#333', 
                  color: 'white', 
                  border: 'none', 
                  fontSize: '1rem', 
                  fontWeight: 'bold', 
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e50914'}
                onMouseLeave={(e) => e.target.style.background = '#333'}
              >
                Remover
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
