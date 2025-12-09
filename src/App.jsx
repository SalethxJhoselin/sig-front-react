import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { AuthProvider } from './contexts/AuthContext'
import HomePage from './pages/HomePage'
import LineasPage from './pages/LineasPage'
import LoginPage from './pages/LoginPage'
import MapaPage from './pages/MapaPage'
import ParadasPage from './pages/ParadasPage'
import PerfilPage from './pages/PerfilPage'
import PlanificadorPage from './pages/PlanificadorPage'
import RegistroPage from './pages/RegistroPage'
import RutaDetailPage from './pages/RutaDetailPage'
import RutasPage from './pages/RutasPage'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegistroPage />} />
          
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="lineas" element={<LineasPage />} />
            <Route path="paradas" element={<ParadasPage />} />
            <Route path="rutas" element={<RutasPage />} />
            <Route path="rutas/:id" element={<RutaDetailPage />} />
            <Route path="planificador" element={<PlanificadorPage />} />
            <Route path="mapa" element={<MapaPage />} />
            <Route path="perfil" element={<PerfilPage />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
