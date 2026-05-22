import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Importando as imagens locais da pasta assets
import imgSenhorDosAneis from '../assets/senhorDosAneis.jpg';
import imgOHobbit from '../assets/oHobbit.jpg';
import imgDuna from '../assets/duna.jpg';
import imgBladeRunner from '../assets/bladeRunner.jpg';
import imgLucy from '../assets/lucy.jpg';
import imgAvatar from '../assets/avatar.jpg';

export default function Home() {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const filmesMock = [
      { id: 1, titulo: 'Senhor dos Anéis', poster: imgSenhorDosAneis },
      { id: 2, titulo: 'O Hobbit', poster: imgOHobbit },
      { id: 3, titulo: 'Duna', poster: imgDuna },
      { id: 4, titulo: 'Blade Runner', poster: imgBladeRunner },
      { id: 5, titulo: 'Lucy', poster: imgLucy },
      { id: 6, titulo: 'Avatar', poster: imgAvatar }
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
