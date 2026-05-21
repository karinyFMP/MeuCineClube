import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function DetalhesFilme() {
  // 1. Usamos useParams para capturar o ID dinâmico passado na URL (/filme/:id)
  const { id } = useParams();
  
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // 2. useEffect com a dependência correta [id] para buscar o filme sempre que o ID mudar
  useEffect(() => {
    const filmesMock = [
      { 
        id: 1, 
        titulo: 'Senhor dos Anéis', 
        poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Senhor+dos+Anéis',
        sinopse: 'Um jovem hobbit chamado Frodo Bolseiro é encarregado de destruir o Um Anel para salvar a Terra-média das forças sombrias de Sauron.',
        diretor: 'Peter Jackson',
        elenco: 'Elijah Wood, Ian McKellen, Viggo Mortensen, Orlando Bloom'
      },
      { 
        id: 2, 
        titulo: 'O Hobbit', 
        poster: 'https://placehold.co/300x450/1e293b/ffffff?text=O+Hobbit',
        sinopse: 'Bilbo Bolseiro vive uma vida pacífica até ser recrutado pelo mago Gandalf para ajudar um grupo de anões a recuperar seu reino perdido do dragão Smaug.',
        diretor: 'Peter Jackson',
        elenco: 'Martin Freeman, Ian McKellen, Richard Armitage, Ken Stott'
      },
      { 
        id: 3, 
        titulo: 'Duna', 
        poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Duna',
        sinopse: 'Paul Atreides, um jovem brilhante e talentoso, deve viajar para o planeta mais perigoso do universo para garantir o futuro de seu povo.',
        diretor: 'Denis Villeneuve',
        elenco: 'Timothée Chalamet, Rebecca Ferguson, Oscar Isaac, Zendaya'
      },
      { 
        id: 4, 
        titulo: 'Blade Runner', 
        poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Blade+Runner',
        sinopse: 'Um novo blade runner, o oficial K da polícia de Los Angeles, descobre um segredo há muito enterrado que tem o potencial de mergulhar o que resta da sociedade no caos.',
        diretor: 'Denis Villeneuve',
        elenco: 'Ryan Gosling, Harrison Ford, Ana de Armas, Sylvia Hoeks'
      },
      { 
        id: 5, 
        titulo: 'Lucy', 
        poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Lucy',
        sinopse: 'Uma mulher acidentalmente ganha habilidades sobre-humanas quando uma droga sintética é absorvida por seu sistema, transformando-a em uma guerreira implacável.',
        diretor: 'Luc Besson',
        elenco: 'Scarlett Johansson, Morgan Freeman, Choi Min-sik, Amr Waked'
      },
      { 
        id: 6, 
        titulo: 'Avatar', 
        poster: 'https://placehold.co/300x450/1e293b/ffffff?text=Avatar',
        sinopse: 'No exuberante planeta Pandora, um fuzileiro naval paraplégico se infiltra na civilização Na\'vi e se vê dividido entre seguir suas ordens e proteger o mundo que aprendeu a amar.',
        diretor: 'James Cameron',
        elenco: 'Sam Worthington, Zoe Saldana, Sigourney Weaver, Stephen Lang'
      }
    ];

    // Encontra o filme que tem o mesmo ID recebido pela URL (convertendo id de string para número)
    const filmeEncontrado = filmesMock.find((f) => f.id === Number(id));

    // Simula uma resposta do servidor após 500ms
    const temporizador = setTimeout(() => {
      setFilme(filmeEncontrado);
      setCarregando(false);
    }, 500);

    return () => clearTimeout(temporizador);
  }, [id]); // Sempre que a URL mudar (ex: ir do filme 1 pro filme 2), recarrega as informações

  // 4. Botão simulando ação de favoritar
  const handleFavoritar = () => {
    alert(`🎬 Filme "${filme?.titulo}" adicionado aos favoritos! ❤️`);
    console.log(`Filme favoritado:`, filme);
  };

  if (carregando) {
    return (
      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <h2>Carregando detalhes... 🎬</h2>
      </div>
    );
  }

  // Tratamento caso a pessoa digite um ID na URL que não exista no nosso banco mockado
  if (!filme) {
    return (
      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <h2>Filme não encontrado! ❌</h2>
        <Link to="/" style={{ color: '#e50914', textDecoration: 'none', fontWeight: 'bold' }}>
          Voltar para a Home
        </Link>
      </div>
    );
  }

  // 3. Exibição das informações do filme na tela
  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/" style={{ display: 'inline-block', marginBottom: '1.5rem', textDecoration: 'none', color: '#e50914', fontWeight: 'bold' }}>
        ← Voltar para a Home
      </Link>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <img 
          src={filme.poster} 
          alt={`Poster do filme ${filme.titulo}`} 
          style={{ width: '300px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.2)', height: 'auto' }} 
        />
        
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h1 style={{ marginBottom: '1rem' }}>{filme.titulo}</h1>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            <strong>Sinopse:</strong> {filme.sinopse}
          </p>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>Diretor:</strong> {filme.diretor}
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            <strong>Elenco:</strong> {filme.elenco}
          </p>
          
          <button 
            onClick={handleFavoritar}
            style={{ 
              padding: '0.75rem 1.5rem', 
              background: '#e50914', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              fontSize: '1rem', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            ❤️ Adicionar aos Favoritos
          </button>
        </div>
      </div>
    </div>
  );
}
