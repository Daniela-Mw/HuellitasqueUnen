
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

function DashboardRescatista() {
  const [estadisticas, setEstadisticas] = useState({
    total_mascotas: 0,
    disponibles: 0,
    adoptadas: 0,
    en_tratamiento: 0,
  })

  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const obtenerEstadisticas = async () => {
      try {
        setCargando(true)
        setError('')

        const respuesta = await api.get(
          '/dashboard/estadisticas/rescatista'
        )

        setEstadisticas(respuesta.data.datos)

      } catch (error) {
        console.error('Error al cargar estadísticas:', error)

        setError(
          error.response?.data?.mensaje ||
          'No fue posible cargar las estadísticas.'
        )
      } finally {
        setCargando(false)
      }
    }

    obtenerEstadisticas()
  }, [])

  return (
    <>
      <header className="admin-header">
        <div>
          <span className="admin-header-label">
            PANEL DE GESTIÓN
          </span>

          <h1>Panel del rescatista</h1>

          <p>
            Administra las mascotas que están buscando un hogar.
          </p>
        </div>
      </header>

      <section className="admin-welcome">
        <div>
          <span>BIENVENIDO A HUELLITAS QUE UNEN</span>

          <h2>¡Gracias por ayudar a nuestros animalitos!</h2>

          <p>
            Desde este espacio puedes registrar nuevas mascotas,
            consultar los animales que tienes publicados y mantener
            actualizada su información para encontrarles una familia.
          </p>
        </div>

        <div className="admin-welcome-illustration">
          🐾
        </div>
      </section>

      <section className="admin-section">
        <div className="admin-section-heading">
          <h2>Resumen de mis mascotas</h2>

          <p>
            Consulta el estado actual de tus publicaciones.
          </p>
        </div>

        {error && (
          <p className="mensaje-error">
            {error}
          </p>
        )}

        <div className="admin-stats-grid">

          <div className="admin-stat-card">
            <span className="admin-stat-label">
              Total de mascotas
            </span>

            <strong className="admin-stat-number">
              {cargando ? '...' : estadisticas.total_mascotas}
            </strong>

            <span>Registradas por ti</span>
          </div>

          <div className="admin-stat-card">
            <span className="admin-stat-label">
              Disponibles
            </span>

            <strong className="admin-stat-number">
              {cargando ? '...' : estadisticas.disponibles}
            </strong>

            <span>Buscando un hogar</span>
          </div>

          <div className="admin-stat-card">
            <span className="admin-stat-label">
              Adoptadas
            </span>

            <strong className="admin-stat-number">
              {cargando ? '...' : estadisticas.adoptadas}
            </strong>

            <span>Con una nueva familia</span>
          </div>

          <div className="admin-stat-card">
            <span className="admin-stat-label">
              En tratamiento
            </span>

            <strong className="admin-stat-number">
              {cargando ? '...' : estadisticas.en_tratamiento}
            </strong>

            <span>En seguimiento de salud</span>
          </div>

        </div>
      </section>

      <section className="admin-section">
        <div className="admin-section-heading">
          <h2>Gestión de mascotas</h2>

          <p>
            Accede rápidamente a las funciones de tu cuenta.
          </p>
        </div>

        <div className="admin-bottom-grid">

          <div className="admin-content-card">
            <h2>Registrar una mascota</h2>

            <p className="admin-card-description">
              Publica una nueva mascota para que pueda encontrar
              una familia responsable.
            </p>

            <div className="admin-management-list">
              <div>
                <span className="management-icon">＋</span>

                <div>
                  <strong>Registrar mascota</strong>
                  <p>
                    Ingresa los datos y la información del animal.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/rescatista/registrar-mascota"
              className="rescatista-action-link"
            >
              Registrar mascota
            </Link>
          </div>

          <div className="admin-content-card">
            <h2>Mis mascotas</h2>

            <p className="admin-card-description">
              Consulta y administra las mascotas que has registrado
              en la plataforma.
            </p>

            <div className="admin-management-list">
              <div>
                <span className="management-icon">🐾</span>

                <div>
                  <strong>Mis publicaciones</strong>
                  <p>
                    Revisa y gestiona la información de tus mascotas.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/rescatista/mis-mascotas"
              className="rescatista-action-link"
            >
              Ver mis mascotas
            </Link>
          </div>

        </div>
      </section>

      <footer className="admin-footer">
        <span>Huellitas que Unen</span>
        <span>Juntos por el bienestar animal</span>
      </footer>
    </>
  )
}

export default DashboardRescatista
