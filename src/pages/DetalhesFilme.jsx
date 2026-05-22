import { useParams, Link } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import { FavoritosContext } from '../contexts/FavoritosContext';

// Importando as imagens locais da pasta assets
import imgSenhorDosAneis from '../assets/senhorDosAneis.jpg';
import imgOHobbit from '../assets/oHobbit.jpg';
import imgDuna from '../assets/duna.jpg';
import imgBladeRunner from '../assets/bladeRunner.jpg';
import imgLucy from '../assets/lucy.jpg';
import imgAvatar from '../assets/avatar.jpg';

export default function DetalhesFilme() {
  const { id } = useParams();
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const { favoritos, adicionarFavorito, removerFavorito } = useContext(FavoritosContext);

  useEffect(() => {
    const filmesMock = [
      { id: 1, titulo: 'Senhor dos Anéis', poster: imgSenhorDosAneis, sinopse: 'Um jovem hobbit chamado Frodo Bolseiro é encarregado de destruir o Um Anel para salvar a Terra-média das forças sombrias de Sauron.', diretor: 'Peter Jackson', elenco: 'Elijah Wood, Ian McKellen, Viggo Mortensen, Orlando Bloom' },
      { id: 2, titulo: 'O Hobbit', poster: imgOHobbit, sinopse: 'Bilbo Bolseiro vive uma vida pacífica até ser recrutado pelo mago Gandalf para ajudar um grupo de anões a recuperar seu reino perdido do dragão Smaug.', diretor: 'Peter Jackson', elenco: 'Martin Freeman, Ian McKellen, Richard Armitage, Ken Stott' },
      { id: 3, titulo: 'Duna', poster: imgDuna, sinopse: 'Paul Atreides, um jovem brilhante e talentoso, deve viajar para o planeta mais perigoso do universo para garantir o futuro de seu povo.', diretor: 'Denis Villeneuve', elenco: 'Timothée Chalamet, Rebecca Ferguson, Oscar Isaac, Zendaya' },
      { id: 4, titulo: 'Blade Runner', poster: imgBladeRunner, sinopse: 'Um novo blade runner descobre um segredo há muito enterrado que tem o potencial de mergulhar o que resta da sociedade no caos.', diretor: 'Denis Villeneuve', elenco: 'Ryan Gosling, Harrison Ford, Ana de Armas, Sylvia Hoeks' },
      { id: 5, titulo: 'Lucy', poster: imgLucy, sinopse: 'Uma mulher acidentalmente ganha habilidades sobre-humanas quando uma droga sintética é absorvida por seu sistema, transformando-a em uma guerreira implacável.', diretor: 'Luc Besson', elenco: 'Scarlett Johansson, Morgan Freeman, Choi Min-sik, Amr Waked' },
      { id: 6, titulo: 'Avatar', poster: imgAvatar, sinopse: 'No exuberante planeta Pandora, um fuzileiro naval paraplégico se infiltra na civilização Na\'vi e se vê dividido entre seguir suas ordens e proteger o mundo que aprendeu a amar.', diretor: 'James Cameron', elenco: 'Sam Worthington, Zoe Saldana, Sigourney Weaver, Stephen Lang' }
    ];

    const filmeEncontrado = filmesMock.find((f) => f.id === Number(id));

    const temporizador = setTimeout(() => {
      setFilme(filmeEncontrado);
      setCarregando(false);
    }, 500);

    return () => clearTimeout(temporizador);
  }, [id]);

  if (carregando) {
    return <div className="container empty-state" style={{border: 'none', background: 'transparent'}}><h2>Carregando detalhes... 🎬</h2></div>;
  }

  if (!filme) {
    return (
      <div className="container empty-state">
        <h2>Filme não encontrado! ❌</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>Voltar para a Home</Link>
      </div>
    );
  }

  const isFavorito = favoritos.some((f) => f.id === filme.id);

  const handleToggleFavorito = () => {
    if (isFavorito) {
      removerFavorito(filme.id);
    } else {
      adicionarFavorito(filme);
    }
  };

  return (
    <div className="container">
      <Link to="/" style={{ display: 'inline-block', marginBottom: '2rem', textDecoration: 'none', fontWeight: 'bold', color: 'var(--primary-color)' }}>
        ← Voltar
      </Link>
      
      <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', backgroundColor: 'var(--card-bg)', padding: '2rem', borderRadius: '12px', boxShadow: 'var(--card-shadow)', border: '1px solid var(--border-color)' }}>
        <img 
          src={filme.poster} 
          alt={`Poster de ${filme.titulo}`} 
          style={{ width: '300px', borderRadius: '8px', objectFit: 'cover' }} 
        />
        
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>{filme.titulo}</h1>
          <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
            <span style={{ padding: '0.2rem 0.6rem', background: 'var(--border-color)', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 'bold' }}>Ficção</span>
            <span style={{ padding: '0.2rem 0.6rem', background: 'var(--border-color)', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 'bold' }}>Ação</span>
          </div>
          
          <p style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '1.5rem', opacity: 0.9 }}>
            <strong>Sinopse:</strong><br/>{filme.sinopse}
          </p>
          <p style={{ marginBottom: '0.5rem', opacity: 0.9 }}><strong>Diretor:</strong> {filme.diretor}</p>
          <p style={{ marginBottom: '2rem', opacity: 0.9 }}><strong>Elenco:</strong> {filme.elenco}</p>
          
          <button 
            onClick={handleToggleFavorito}
            className={isFavorito ? "btn btn-secondary" : "btn btn-primary"}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            {isFavorito ? '❌ Remover dos Favoritos' : '❤️ Adicionar aos Favoritos'}
          </button>
        </div>
      </div>
    </div>
  );
}
