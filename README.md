# 🎬 MeuCineClube

Um catálogo interativo de filmes inspirado em plataformas de streaming modernas. Desenvolvido do zero para aplicar na prática conceitos avançados e boas práticas do ecossistema React.

A aplicação permite que os usuários visualizem uma lista de filmes em cartaz, leiam os detalhes e sinopses de cada um, alternem entre Tema Claro e Tema Escuro, e gerenciem sua própria lista de filmes favoritos com persistência de dados. O projeto inclui um sistema simulado de autenticação para proteger áreas privadas da aplicação.

---

## 📸 Capturas de Tela (Screenshots)

*(Adicione suas capturas de tela aqui substituindo os links de exemplo abaixo)*

> **Home - Tema Escuro**
> 
> ![Tela Inicial](https://placehold.co/800x400/1e293b/ffffff?text=Coloque+sua+Screenshot+Aqui)

> **Tela de Detalhes**
> 
> ![Detalhes do Filme](https://placehold.co/800x400/1e293b/ffffff?text=Coloque+sua+Screenshot+Aqui)

> **Área Privada - Favoritos**
> 
> ![Lista de Favoritos](https://placehold.co/800x400/1e293b/ffffff?text=Coloque+sua+Screenshot+Aqui)

---

## 🚀 Tecnologias Utilizadas

Este projeto foi construído utilizando as seguintes ferramentas:

* **Vite**: Ferramenta de build extremamente rápida para inicialização e desenvolvimento.
* **React**: Biblioteca JavaScript para construção de interfaces de usuário.
* **React Router DOM (v6)**: Sistema de roteamento dinâmico para aplicações de página única (SPA).
* **Context API**: Gerenciamento de estados globais nativo do React.
* **CSS Standard**: Estilização pura com variáveis (`:root`), Flexbox e CSS Grid para layouts responsivos.

---

## 🧠 Conceitos Aplicados na Prática

O desenvolvimento do MeuCineClube focou no domínio dos fundamentos modernos do React:

* **React Hooks (`useState`, `useEffect`, `useContext`, `useParams`, `useNavigate`)**: Utilizados intensamente para lidar com ciclo de vida, captura de dados da URL, navegação imperativa e gerenciamento de estados locais.
* **Context API para Estados Globais**: Empregado de maneira robusta em três pilares do app:
  * `ThemeContext`: Alternância global entre Modo Claro e Escuro com injeção de classes de estilo.
  * `AuthContext`: Sistema de login simulado guardando o nome da sessão em toda a árvore de componentes.
  * `FavoritosContext`: Gerenciador do catálogo individual de filmes favoritos do usuário.
* **Rotas Dinâmicas e Aninhadas**: Uso do `/filme/:id` para renderizar dinamicamente o componente de detalhes do filme com base no ID da URL atual.
* **Rotas Protegidas (Protected Routes)**: Criação de um componente barreira `<RotaProtegida />` que restringe a página de Favoritos apenas a usuários autenticados, redirecionando visitantes não-autorizados diretamente para a tela de Login usando `<Navigate />`.
* **Persistência de Dados (Local Storage)**: O aplicativo "lembra" do seu tema escolhido, da sua sessão de login e da sua lista de filmes favoritos de forma inteligente, evitando piscadas de tela (flickers) através de Inicialização Preguiçosa (*Lazy Initialization*) do `useState`.
* **Imutabilidade**: Princípio estritamente seguido ao adicionar e remover itens no `FavoritosContext` através de ferramentas como Spread Operator (`...`) e o método `.filter()`.

---

## ⚙️ Como Instalar e Rodar o Projeto

Siga os passos abaixo para testar a aplicação no seu ambiente local.

**1. Clone ou baixe o repositório**
Se usar o terminal, rode o comando abaixo:
```bash
git clone https://github.com/karinyFMP/MeuCineClube.git
```

**2. Acesse a pasta do projeto**
```bash
cd MeuCineClube
```

**3. Instale as dependências**
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado no seu computador.
```bash
npm install
```

**4. Execute o servidor de desenvolvimento**
```bash
npm run dev
```

**5. Abra no navegador**
O terminal exibirá um link local (geralmente `http://localhost:5173/`). Basta clicar nele segurando a tecla `Ctrl` ou copiar e colar o link no seu navegador.

---

### 💡 Desenvolvido com muita dedicação para estudos práticos em React!
