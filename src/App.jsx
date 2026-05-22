import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Favoritos from './pages/Favoritos';
import DetalhesFilme from './pages/DetalhesFilme';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { FavoritosProvider } from './contexts/FavoritosContext'; // Novo contexto importado
import RotaProtegida from './routes/RotaProtegida';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        {/* Envolvemos nossa aplicação com o FavoritosProvider */}
        <FavoritosProvider>
          <BrowserRouter>
            <Header />
            
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/filme/:id" element={<DetalhesFilme />} />
              
              <Route element={<RotaProtegida />}>
                <Route path="/favoritos" element={<Favoritos />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </FavoritosProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
