import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Login() {
  const [nome, setNome] = useState('');
  
  // Consumimos a função de login do nosso contexto
  const { login } = useContext(AuthContext);
  
  // Inicializamos o hook useNavigate para redirecionamento
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que a página recarregue ao enviar o formulário
    
    if (nome.trim() !== '') {
      login(nome); // Chama a função de login passando o nome
      navigate('/'); // Redireciona para a página Home
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h2>Bem-vindo ao MeuCineClube</h2>
      <p style={{ marginBottom: '2rem' }}>Por favor, identifique-se para entrar.</p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input 
          type="text" 
          placeholder="Digite seu nome..." 
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
          style={{ 
            padding: '0.75rem', 
            borderRadius: '4px', 
            border: '1px solid #ccc',
            fontSize: '1rem'
          }}
        />
        
        <button 
          type="submit"
          style={{ 
            padding: '0.75rem', 
            background: '#e50914', // Um vermelho estilo Netflix
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Entrar
        </button>
      </form>
    </div>
  );
}
