import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Favoritos from './pages/Favoritos';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import RotaProtegida from './routes/RotaProtegida'; // Importamos nossa nova barreira de segurança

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
            
            {/* --- Rotas Privadas (Apenas logados) --- */}
            {/* Envelopamos as rotas que queremos proteger dentro do elemento RotaProtegida */}
            <Route element={<RotaProtegida />}>
              <Route path="/favoritos" element={<Favoritos />} />
              {/* Se tivéssemos outras rotas privadas como '/perfil', colocaríamos aqui dentro também */}
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
