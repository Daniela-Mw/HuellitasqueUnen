
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import Register from './pages/Register'

// Administrador
import DashboardAdmin from './pages/admin/DashboardAdmin'
import GestionUsuarios from './pages/admin/GestionUsuarios'
import AdminLayout from './pages/admin/AdminLayout'
import GestionMascotas from './pages/admin/GestionMascotas'
import GestionSolicitudes from './pages/admin/GestionSolicitudes'
import GestionDonaciones from './pages/admin/GestionDonaciones'
import ReportesEstadisticas from './pages/admin/ReportesEstadisticas'

// Usuario
import UserLayout from './pages/user/UserLayout'
import DashboardUser from './pages/user/DashboardUser'
import Home from './pages/user/Home'
import Mascotas from './pages/user/Mascotas'
import CrearMascota from './pages/user/CrearMascota'
import EditarMascota from './pages/user/EditarMascota'
import EditProfile from './pages/user/EditProfile'
import MisSolicitudes from './pages/user/MisSolicitudes'

// Rescatista
import RescatistaLayout from './pages/rescatista/RescatistaLayout'
import DashboardRescatista from './pages/rescatista/DashboardRescatista'
import MisMascotas from './pages/rescatista/MisMascotas'
import EditarMascotaRescatista from './pages/rescatista/EditarMascotaRescatista'
import CrearMascotaRescatista from './pages/rescatista/CrearMascotaRescatista'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Ruta principal */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Acceso y registro */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Administrador */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<DashboardAdmin />} />
          <Route path="/admin/mascotas" element={<GestionMascotas />} />
          <Route path="/admin/usuarios" element={<GestionUsuarios />} />
          <Route path="/admin/donaciones" element={<GestionDonaciones />} />
          <Route path="/admin/solicitudes" element={<GestionSolicitudes />} />
          <Route path="/admin/reportes" element={<ReportesEstadisticas />} />
        </Route>

        {/* Usuario */}
        <Route element={<UserLayout />}>
          <Route path="/mis-solicitudes" element={<MisSolicitudes />} />
          <Route path="/user" element={<DashboardUser />} />
          <Route path="/home" element={<Home />} />
          <Route path="/mascotas" element={<Mascotas />} />
          <Route path="/editar-mascota/:id" element={<EditarMascota />} />
          <Route path="/perfil" element={<EditProfile />} />
        </Route>

        {/* Rescatista */}
        <Route element={<RescatistaLayout />}>
          <Route
            path="/rescatista"
            element={<DashboardRescatista />}
          />

          <Route
            path="/rescatista/registrar-mascota"
            element={<CrearMascotaRescatista />}
          />

          <Route
            path="/rescatista/mis-mascotas"
            element={<MisMascotas />}
          />
        </Route>

        <Route
          path="/rescatista/editar-mascota"
          element={<EditarMascotaRescatista />}
        />

        {/* Páginas no encontradas */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
