
import { Link, Outlet, useLocation } from 'react-router-dom'

function AdminLayout() {
  const location = useLocation()

  const estaActivo = (ruta) => {
    return ruta === '/admin'
      ? location.pathname === ruta
      : location.pathname === ruta
  }

  return (
    <div className="admin-dashboard">

      {/* MENÚ LATERAL */}
      <aside className="admin-sidebar">

        <div className="admin-brand">
          <span className="admin-brand-icon">🐾</span>
          <div>
            <h2>Huellitas</h2>
            <p>que Unen</p>
          </div>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrador</strong>
            <span>Panel de control</span>
          </div>
        </div>

        <nav className="admin-navigation">

          <p className="admin-menu-title">MENÚ PRINCIPAL</p>

          <Link
            to="/admin"
            className={`admin-nav-item ${estaActivo('/admin') ? 'active' : ''}`}
          >
            <span>▦</span>
            Resumen general
          </Link>

          <Link
            to="/admin/usuarios"
            className={`admin-nav-item ${estaActivo('/admin/usuarios') ? 'active' : ''}`}
          >
            <span>👥</span>
            Gestión de usuarios
          </Link>

          <Link
            to="/admin/mascotas"
            className={`admin-nav-item ${estaActivo('/admin/mascotas') ? 'active' : ''}`}
          >
            <span>🐶</span>
            Gestión de mascotas
          </Link>

          <Link
            to="/admin/solicitudes"
            className={`admin-nav-item ${estaActivo('/admin/solicitudes') ? 'active' : ''}`}
          >
            <span>📋</span>
            Solicitudes de adopción
          </Link>

          <Link
            to="/admin/donaciones"
            className={`admin-nav-item ${estaActivo('/admin/donaciones') ? 'active' : ''}`}
          >
            <span>🎁</span>
            Donaciones
          </Link>

          <Link
            to="/admin/reportes"
            className={`admin-nav-item ${estaActivo('/admin/reportes') ? 'active' : ''}`}
          >
            <span>📊</span>
            Reportes y estadísticas
          </Link>

          <p className="admin-menu-title admin-menu-bottom">
            CUENTA
          </p>

          <Link to="/login" className="admin-nav-item admin-logout">
            <span>↪</span>
            Cerrar sesión
          </Link>

        </nav>

        <div className="admin-sidebar-footer">
          <span>🐾</span>
          <p>Juntos por el bienestar animal</p>
        </div>

      </aside>

      {/* CONTENIDO DE CADA SECCIÓN */}
      <main className="admin-main">
        <Outlet />
      </main>

    </div>
  )
}

export default AdminLayout
