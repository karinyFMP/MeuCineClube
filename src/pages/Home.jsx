import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  // 1. Iniciamos o estado dos filmes como um array vazio e o status de carregamento como true
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // 2. useEffect simula o carregamento dos dados quando a página abre
  useEffect(() => {
    // Array com os dados mockados que você solicitou
    const filmesMock = [
      { id: 1, titulo: 'Senhor dos Anéis', poster: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Senhor+dos+Anéis' },
      { id: 2, titulo: 'O Hobbit', poster: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=O+Hobbit' },
      { id: 3, titulo: 'Duna', poster: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Duna' },
      { id: 4, titulo: 'Blade Runner', poster: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Blade+Runner' },
      { id: 5, titulo: 'Lucy', poster: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Lucy' },
      { id: 6, titulo: 'Avatar', poster: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Avatar' }
    ];

    // O setTimeout simula a demora de uma requisição na internet (1 segundo)
    const temporizador = setTimeout(() => {
      setFilmes(filmesMock); // Atualiza a lista com os filmes
      setCarregando(false);  // Esconde o aviso de carregando
    }, 1000);

    // Limpeza de boas práticas caso o componente desmonte antes do tempo acabar
    return () => clearTimeout(temporizador);
  }, []); // Array vazio garante que rode apenas uma vez quando a página carregar

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Em Cartaz no CineClube 🍿</h1>

      {/* 3. Lógica de renderização condicional */}
      {carregando ? (
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <h2>Carregando os filmes... 🎬</h2>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
          gap: '2rem' 
        }}>
          {filmes.map((filme) => (
            /* 4. Link apontando para a página de detalhes usando o ID dinamicamente */
            <Link 
              key={filme.id} 
              to={`/filme/${filme.id}`} 
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{ 
                border: '1px solid #ccc', 
                borderRadius: '8px',
                overflow: 'hidden',
                textAlign: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                cursor: 'pointer'
              }}>
                <img 
                  src={filme.poster} 
                  alt={`Poster do filme ${filme.titulo}`} 
                  style={{ width: '100%', display: 'block', height: 'auto' }} 
                />
                <h3 style={{ padding: '1rem', margin: 0, fontSize: '1.2rem' }}>
                  {filme.titulo}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
