import { createContext, useState, useEffect } from 'react';

// 1. Criamos o contexto de autenticação
export const AuthContext = createContext();

// 2. Criamos o Provedor (Provider) para envolver a aplicação
export function AuthProvider({ children }) {
  // Inicializamos o estado buscando primeiro no localStorage para ver se o usuário já estava logado
  const [usuario, setUsuario] = useState(() => {
    const usuarioSalvo = localStorage.getItem('usuario');
    return usuarioSalvo ? JSON.parse(usuarioSalvo) : null;
  });

  // useEffect que observa as mudanças no estado 'usuario'
  // Toda vez que o usuário logar ou deslogar, atualizamos o localStorage
  useEffect(() => {
    if (usuario) {
      // Se houver um usuário, salvamos no localStorage convertido em string (JSON)
      localStorage.setItem('usuario', JSON.stringify(usuario));
    } else {
      // Se o usuário for null (logout), removemos do localStorage
      localStorage.removeItem('usuario');
    }
  }, [usuario]);

  // Função para fazer o login (recebe o nome e seta no estado)
  const login = (nome) => {
    setUsuario({ nome });
  };

  // Função para fazer logout (limpa o estado)
  const logout = () => {
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
