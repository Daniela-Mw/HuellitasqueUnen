
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'

function UserLayout() {
  const location = useLocation()
  const navigate = useNavigate()

  const usuarioGuardado =
    localStorage.getItem('usuario') ||
    sessionStorage.getItem('usuario')

  const usuario = usuarioGuardado
    ? JSON.parse(usuarioGuardado)
    : null

  const nombre = usuario?.pers_primer_nombre || 'Adoptante'
  const apellido = usuario?.pers_primer_apellido || ''

  const iniciales = `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase()

  const estaActivo = (ruta) => {
    return location.pathname === ruta
  }

  const cerrarSesion = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('usuario')

    navigate('/login')
  }

  return (
    <div className="admin-dashboard">

      {/* MENÚ LATERAL */}
      <aside className="admin-sidebar">

        {/* MARCA */}
        <div className="admin-brand">
          <span className="admin-brand-icon">🐾</span>
          <div>
            <h2>Huellitas</h2>
            <p>que Unen</p>
          </div>
        </div>

        {/* PERFIL DEL ADOPTANTE */}
        <div className="admin-profile">
          <div className="admin-avatar">
            {iniciales}
          </div>

          <div>
            <strong>{nombre} {apellido}</strong>
            <span>Adoptante</span>
          </div>
        </div>

        {/* NAVEGACIÓN */}
        <nav className="admin-navigation">

          <p className="admin-menu-title">MENÚ PRINCIPAL</p>

          <Link
            to="/user"
            className={`admin-nav-item ${estaActivo('/user') ? 'active' : ''}`}
          >
            <span>▦</span>
            Inicio
          </Link>

          <Link
            to="/mascotas"
            className={`admin-nav-item ${estaActivo('/mascotas') ? 'active' : ''}`}
          >
            <span>🐶</span>
            Explorar mascotas
          </Link>

          <Link
            to="/mis-solicitudes"
            className={`admin-nav-item ${estaActivo('/mis-solicitudes') ? 'active' : ''}`}
          >
            <span>📋</span>
            Mis solicitudes
          </Link>

          <Link
            to="/perfil"
            className={`admin-nav-item ${estaActivo('/perfil') ? 'active' : ''}`}
          >
            <span>👤</span>
            Mi perfil
          </Link>

          <p className="admin-menu-title admin-menu-bottom">
            CUENTA
          </p>

          <button
            type="button"
            className="admin-nav-item admin-logout"
            onClick={cerrarSesion}
          >
            <span>↪</span>
            Cerrar sesión
          </button>

        </nav>

        {/* PIE DEL MENÚ */}
        <div className="admin-sidebar-footer">
          <span>🐾</span>
          <p>Juntos por el bienestar animal</p>
        </div>

      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="admin-main">
        <Outlet />
      </main>

    </div>
  )
}

export default UserLayout
