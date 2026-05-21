import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Favoritos from './pages/Favoritos';
import { ThemeProvider } from './contexts/ThemeContext'; // Importamos o Provedor

function App() {
  return (
    // Envolvemos a aplicação toda com o ThemeProvider para que o contexto funcione em qualquer lugar
    <ThemeProvider>
      <BrowserRouter>
        {/* O Header fica fora das Routes para ser renderizado em todas as páginas */}
        <Header />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/favoritos" element={<Favoritos />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
