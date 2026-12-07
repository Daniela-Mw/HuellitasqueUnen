
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

function DashboardAdmin() {

  const [estadisticas, setEstadisticas] = useState({
    total_usuarios: 0,
    total_publicaciones: 0,
    total_solicitudes: 0,
    total_donaciones: 0
  })

  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const obtenerEstadisticas = async () => {
      try {
        const token =
          localStorage.getItem('token') ||
          sessionStorage.getItem('token')

        if (!token) {
          throw new Error('No se encontró el token de administrador.')
        }

        const respuesta = await fetch(
          'http://localhost:3000/api/dashboard/estadisticas',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const resultado = await respuesta.json()

        if (!respuesta.ok) {
          throw new Error(
            resultado.mensaje || 'No se pudieron obtener las estadísticas.'
          )
        }

        setEstadisticas(resultado.datos)
      } catch (error) {
        console.error('Error al cargar estadísticas:', error)
        setError(error.message)
      } finally {
        setCargando(false)
      }
    }

    obtenerEstadisticas()
  }, [])

  return (
  <>

      {/* CONTENIDO PRINCIPAL */}

        <header className="admin-header">
          <div>
            <span className="admin-header-label">PANEL ADMINISTRATIVO</span>
            <h1>Resumen general</h1>
            <p>Bienvenido a Huellitas que Unen.</p>
          </div>

          <div className="admin-header-user">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrador</strong>
              <span>Cuenta administrativa</span>
            </div>
          </div>
        </header>

        {/* BIENVENIDA */}
        <section className="admin-welcome">
          <div>
            <span>🐾 HUELLITAS QUE UNEN</span>
            <h2>¡Bienvenido al panel de administración!</h2>
            <p>
              Desde aquí podrás supervisar y gestionar las actividades
              de nuestra plataforma de adopción animal.
            </p>
          </div>

          <div className="admin-welcome-illustration">
            🐕 🐈
          </div>
        </section>

        {/* ESTADÍSTICAS */}
        <section className="admin-section">

          <div className="admin-section-heading">
            <div>
              <h2>Resumen de la plataforma</h2>
              <p>Indicadores generales de Huellitas que Unen.</p>
            </div>
          </div>

          <div className="admin-stats-grid">

            <article className="admin-stat-card stat-purple">
              <div className="admin-stat-top">
                <span>Usuarios registrados</span>
                <div className="admin-stat-icon">👥</div>
              </div>
              <h3>{cargando ? '...' : estadisticas.total_usuarios}</h3>
              <p>{error || 'Usuarios registrados en la plataforma'}</p>
            </article>

            <article className="admin-stat-card stat-pink">
              <div className="admin-stat-top">
                <span>Mascotas publicadas</span>
                <div className="admin-stat-icon">🐾</div>
              </div>
             <h3>{cargando ? '...' : estadisticas.total_publicaciones}</h3>
             <p>{error || 'Publicaciones registradas en la plataforma'}</p>
            </article>

            <article className="admin-stat-card stat-mint">
              <div className="admin-stat-top">
                <span>Solicitudes de adopción</span>
                <div className="admin-stat-icon">📋</div>
              </div>
              <h3>{cargando ? '...' : estadisticas.total_solicitudes}</h3>
              <p>{error || 'Solicitudes registradas en la plataforma'}</p>
            </article>

            <article className="admin-stat-card stat-lilac">
              <div className="admin-stat-top">
                <span>Donaciones registradas</span>
                <div className="admin-stat-icon">💜</div>
              </div>
              <h3>{cargando ? '...' : estadisticas.total_donaciones}</h3>
              <p>{error || 'Donaciones registradas en la plataforma'}</p>
            </article>

          </div>
        </section>

        {/* ACCESOS Y ACTIVIDAD */}
        <section className="admin-bottom-grid">

          <div className="admin-content-card">
            <h2>Gestión de la plataforma</h2>
            <p className="admin-card-description">
              Secciones que estarán disponibles para la administración.
            </p>

            <div className="admin-management-list">
              <Link to="/admin/usuarios" className="admin-management-item">
              <span className="management-icon">👥</span>
            <div>
              <strong>Usuarios</strong>
              <p>Administración de cuentas y roles.</p>
            </div>
              <span className="management-arrow">→</span>
            </Link>

              <div>
                <span className="management-icon">🐶</span>
                <div>
                  <strong>Mascotas</strong>
                  <p>Supervisión de publicaciones.</p>
                </div>
                <span className="coming-soon">Próximamente</span>
              </div>

              <div>
                <span className="management-icon">📋</span>
                <div>
                  <strong>Adopciones</strong>
                  <p>Seguimiento de solicitudes.</p>
                </div>
                <span className="coming-soon">Próximamente</span>
              </div>

              <div>
                <span className="management-icon">💜</span>
                <div>
                  <strong>Donaciones</strong>
                  <p>Consulta de aportes realizados.</p>
                </div>
                <span className="coming-soon">Próximamente</span>
              </div>
            </div>
          </div>

          <div className="admin-content-card admin-activity-card">
            <h2>Actividad reciente</h2>
            <p className="admin-card-description">
              Movimientos registrados en la plataforma.
            </p>

            <div className="admin-empty-activity">
              <span>🐾</span>
              <strong>Aún no hay actividad para mostrar</strong>
              <p>
                Aquí aparecerán los movimientos recientes cuando
                conectemos esta sección con la base de datos.
              </p>
            </div>
          </div>

        </section>

        <footer className="admin-footer">
          <p>© 2026 Huellitas que Unen · Todos los derechos reservados.</p>
          <span>Hecho con 💜 por el bienestar animal</span>
        </footer>


    </>
  )
}

export default DashboardAdmin
