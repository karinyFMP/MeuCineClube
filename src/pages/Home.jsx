import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const filmesMock = [
      { id: 1, titulo: 'Senhor dos Anéis', poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Senhor+dos+Anéis' },
      { id: 2, titulo: 'O Hobbit', poster: 'https://placehold.co/300x450/1e293b/ffffff?text=O+Hobbit' },
      { id: 3, titulo: 'Duna', poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Duna' },
      { id: 4, titulo: 'Blade Runner', poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Blade+Runner' },
      { id: 5, titulo: 'Lucy', poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Lucy' },
      { id: 6, titulo: 'Avatar', poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Avatar' }
    ];

    const temporizador = setTimeout(() => {
      setFilmes(filmesMock);
      setCarregando(false);
    }, 800);

    return () => clearTimeout(temporizador);
  }, []);

  return (
    <div className="container">
      <h1 className="page-title">Em Cartaz no CineClube 🍿</h1>

      {carregando ? (
        <div className="empty-state" style={{ border: 'none', background: 'transparent' }}>
          <h2>Carregando os filmes... 🎬</h2>
        </div>
      ) : (
        <div className="movies-grid">
          {filmes.map((filme) => (
            <Link key={filme.id} to={`/filme/${filme.id}`} style={{ textDecoration: 'none' }}>
              <div className="movie-card">
                <img src={filme.poster} alt={filme.titulo} />
                <h3>{filme.titulo}</h3>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
