import { createContext, useState, useEffect } from 'react';

// 1. Criamos o contexto de favoritos
export const FavoritosContext = createContext();

export function FavoritosProvider({ children }) {
  // Inicializamos o estado lendo do localStorage para persistir os favoritos
  const [favoritos, setFavoritos] = useState(() => {
    const salvos = localStorage.getItem('favoritos');
    return salvos ? JSON.parse(salvos) : [];
  });

  // Salva no localStorage sempre que o array de favoritos for modificado
  useEffect(() => {
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
  }, [favoritos]);

  const adicionarFavorito = (filme) => {
    // Verificamos se o filme já existe para não duplicar na lista
    if (!favoritos.some((f) => f.id === filme.id)) {
      // Usamos o operador spread (...) para criar um NOVO array (imutabilidade)
      setFavoritos([...favoritos, filme]); 
    }
  };

  const removerFavorito = (id) => {
    // O filter também retorna um NOVO array (imutabilidade), excluindo o filme com o ID passado
    setFavoritos(favoritos.filter((filme) => filme.id !== id));
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, adicionarFavorito, removerFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}
