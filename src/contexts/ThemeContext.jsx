import { createContext, useState, useEffect } from 'react';

// 1. Criamos o contexto
export const ThemeContext = createContext();

// 2. Criamos o Provedor (Provider) que vai envolver a nossa aplicação
export function ThemeProvider({ children }) {
  // Estado para guardar se o tema atual é 'claro' ou 'escuro'
  const [tema, setTema] = useState('claro');

  // useEffect para monitorar as mudanças do estado 'tema'
  useEffect(() => {
    // Remove as classes antigas do body para evitar bugs
    document.body.classList.remove('tema-claro', 'tema-escuro');
    // Adiciona a classe atual do tema no body (documento inteiro)
    document.body.classList.add(`tema-${tema}`);
  }, [tema]); // O array de dependências com [tema] faz o useEffect rodar sempre que 'tema' mudar

  // Função para inverter o tema atual
  const alternarTema = () => {
    setTema((temaAtual) => (temaAtual === 'claro' ? 'escuro' : 'claro'));
  };

  // Retornamos o Provider passando os valores que queremos disponibilizar globalmente
  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  );
}
