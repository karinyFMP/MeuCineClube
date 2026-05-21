import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function RotaProtegida() {
  // Consumimos o estado do usuário do nosso contexto de autenticação
  const { usuario } = useContext(AuthContext);

  // Se o usuário estiver logado, o <Outlet /> diz para o React Router continuar renderizando a rota filha (ex: Favoritos)
  if (usuario) {
    return <Outlet />;
  } 
  
  // Se o usuário NÃO estiver logado, o <Navigate /> faz o redirecionamento imediato para a página de login
  return <Navigate to="/login" />;
}
