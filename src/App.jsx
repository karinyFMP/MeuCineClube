import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Favoritos from './pages/Favoritos';
import DetalhesFilme from './pages/DetalhesFilme'; // Importamos a página de detalhes
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import RotaProtegida from './routes/RotaProtegida';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Header />
          
          <Routes>
            {/* --- Rotas Públicas (Qualquer um pode acessar) --- */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            
            {/* Adicionando a rota dinâmica para a página de detalhes do filme */}
            <Route path="/filme/:id" element={<DetalhesFilme />} />
            
            {/* --- Rotas Privadas (Apenas logados) --- */}
            <Route element={<RotaProtegida />}>
              <Route path="/favoritos" element={<Favoritos />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
