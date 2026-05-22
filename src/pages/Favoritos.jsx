import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritosContext } from '../contexts/FavoritosContext';

export default function Favoritos() {
  const { favoritos, removerFavorito } = useContext(FavoritosContext);

  return (
    <div className="container">
      <h1 className="page-title">Meus Favoritos ❤️</h1>

      {/* Exemplo de renderização condicional usando as novas classes de Empty State */}
      {favoritos.length === 0 ? (
        <div className="empty-state">
          <h2>Nenhum filme por aqui! 🎥</h2>
          <p>Você ainda não adicionou nenhum filme à sua lista de favoritos. Navegue pelo catálogo e escolha os seus preferidos.</p>
          <Link to="/" className="btn btn-primary">
            Explorar Catálogo
          </Link>
        </div>
      ) : (
        <div className="movies-grid">
          {favoritos.map((filme) => (
            <div key={filme.id} className="movie-card">
              <Link to={`/filme/${filme.id}`} style={{ textDecoration: 'none', color: 'inherit', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <img src={filme.poster} alt={filme.titulo} />
                <h3>{filme.titulo}</h3>
              </Link>
              
              <button 
                onClick={() => removerFavorito(filme.id)}
                className="btn btn-secondary btn-full"
              >
                Remover da Lista
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
