
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import '../../components/layout.css'

function RescatistaLayout() {
  const navigate = useNavigate()
  const location = useLocation()

  const usuarioGuardado =
    localStorage.getItem('usuario') ||
    sessionStorage.getItem('usuario')

  const usuario = usuarioGuardado
    ? JSON.parse(usuarioGuardado)
    : null

  const nombreCompleto = usuario
  ? [
      usuario.pers_primer_nombre,
      usuario.pers_primer_apellido
    ].filter(Boolean).join(' ') || 'Rescatista'
  : 'Rescatista'

  const iniciales = nombreCompleto
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra.charAt(0).toUpperCase())
    .join('')

  const cerrarSesion = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('usuario')
    navigate('/login')
  }

  const estaActivo = (ruta) => {
    if (ruta === '/rescatista') {
      return location.pathname === ruta
    }

    return (
      location.pathname === ruta ||
      location.pathname.startsWith(`${ruta}/`)
    )
  }

  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <span className="admin-brand-icon">🐾</span>

          <div>
            <h2>Huellitas</h2>
            <p>que Unen</p>
          </div>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">
            {iniciales || 'R'}
          </div>

          <div>
            <strong>{nombreCompleto}</strong>
            <span>Rescatista</span>
          </div>
        </div>

        <nav className="admin-navigation">

          <p className="admin-menu-title">
            MENÚ PRINCIPAL
          </p>

          <Link
            to="/rescatista"
            className={`admin-nav-item ${
              estaActivo('/rescatista') ? 'active' : ''
            }`}
          >
            <span>⌂</span>
            Inicio
          </Link>

          <Link
            to="/rescatista/registrar-mascota"
            className={`admin-nav-item ${
              estaActivo('/rescatista/registrar-mascota') ? 'active' : ''
            }`}
          >
            <span>＋</span>
            Registrar mascota
          </Link>

          <Link
            to="/rescatista/mis-mascotas"
            className={`admin-nav-item ${
              estaActivo('/rescatista/mis-mascotas') ? 'active' : ''
            }`}
          >
            <span>🐾</span>
            Mis mascotas
          </Link>

          <p className="admin-menu-title admin-menu-bottom">
            CUENTA
          </p>

          <button
            type="button"
            className="admin-nav-item admin-logout"
            onClick={cerrarSesion}
            style={{
              width: '100%',
              border: 'none',
              background: 'transparent',
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <span>↪</span>
            Cerrar sesión
          </button>

        </nav>

        <div className="admin-sidebar-footer">
          <span>🐾</span>
          <p>Juntos por el bienestar animal</p>
        </div>

      </aside>

      <main className="admin-main">
        <Outlet />
      </main>

    </div>
  )
}

export default RescatistaLayout
