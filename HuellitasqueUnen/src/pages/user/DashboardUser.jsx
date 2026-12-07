
import { Link } from 'react-router-dom'
import '../../components/layout.css'

function DashboardUser() {
  return (
    <div className="adoptante-dashboard">

      {/* ENCABEZADO */}
      <section className="adoptante-bienvenida">
        <div className="adoptante-bienvenida-texto">
          <span className="adoptante-etiqueta">PANEL DE ADOPTANTE</span>

          <h1>¡Bienvenido a Huellitas que Unen!</h1>

          <p>
            Cada adopción es el comienzo de una historia llena de amor.
            Encuentra a tu próximo compañero y transforma una vida.
          </p>

          <Link to="/mascotas" className="adoptante-boton-principal">
            Explorar mascotas
            <span>→</span>
          </Link>
        </div>

        <div className="adoptante-bienvenida-decoracion">
          <span>🐾</span>
        </div>
      </section>

      {/* ACCESOS PRINCIPALES */}
      <section className="adoptante-seccion">
        <div className="adoptante-seccion-titulo">
          <div>
            <h2>¿Qué deseas hacer hoy?</h2>
            <p>Accede rápidamente a las opciones de tu cuenta.</p>
          </div>
        </div>

        <div className="adoptante-tarjetas">

          <Link to="/mascotas" className="adoptante-tarjeta">
            <div className="adoptante-tarjeta-icono mascotas">
              🐶
            </div>

            <h3>Explorar mascotas</h3>

            <p>
              Conoce a los animalitos que esperan encontrar una familia.
            </p>

            <span className="adoptante-tarjeta-enlace">
              Ver mascotas →
            </span>
          </Link>

          <Link to="/mis-solicitudes" className="adoptante-tarjeta">
            <div className="adoptante-tarjeta-icono solicitudes">
              📋
            </div>

            <h3>Mis solicitudes</h3>

            <p>
              Consulta el estado y la información de tus solicitudes
              de adopción.
            </p>

            <span className="adoptante-tarjeta-enlace">
              Consultar solicitudes →
            </span>
          </Link>

          <Link to="/perfil" className="adoptante-tarjeta">
            <div className="adoptante-tarjeta-icono perfil">
              👤
            </div>

            <h3>Mi perfil</h3>

            <p>
              Revisa y actualiza tus datos personales y la información
              de tu cuenta.
            </p>

            <span className="adoptante-tarjeta-enlace">
              Ver mi perfil →
            </span>
          </Link>

        </div>
      </section>

      {/* MENSAJE INSTITUCIONAL */}
      <section className="adoptante-mensaje">
        <div className="adoptante-mensaje-icono">♡</div>

        <div>
          <h2>Cada huellita cuenta</h2>

          <p>
            En Huellitas que Unen creemos que todos los animales merecen
            una oportunidad de encontrar un hogar lleno de cariño.
            Gracias por ser parte de esta comunidad y apoyar la adopción
            responsable.
          </p>
        </div>
      </section>

    </div>
  )
}

export default DashboardUser
