import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [recordar, setRecordar] = useState(false)
  const [mensaje, setMensaje] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!email || !password) {
      setMensaje('Por favor, completa todos los campos.')
      return
    }

    setMensaje('El formulario está listo. Próximamente conectaremos el inicio de sesión con el servidor.')
  }

  return (

    <div className="login-page">

      {/* Decoraciones */}
      <div className="decoracion decoracion-uno"></div>
      <div className="decoracion decoracion-dos"></div>
      <div className="decoracion decoracion-tres"></div>

      {/* Contenido principal */}
      <main className="login-layout">

        {/* Sección izquierda */}
        <section className="login-info">

          <h1>BIENVENIDO</h1>

          <h2>a nuestra comunidad</h2>

          <p className="login-description">
            Inicia sesión para continuar uniéndote a nuestra
            misión de bienestar animal y transformación de vidas.
          </p>

          <div className="login-illustration">
            <div className="illustration-animals">
              🐶 🐱
            </div>

            <h3>Huellitas que Unen</h3>
          </div>

          <div className="login-message">

            <span className="heart-icon">♥</span>

            <p>
              Cada huellita cuenta, cada acción transforma.
              <br />
              <strong>¡Gracias por ser parte del cambio!</strong>
            </p>

          </div>

        </section>

        {/* Sección derecha: formulario */}
        <section className="login-form-section">

          <div className="login-card">

            <div className="login-paw">🐾</div>

            <h2>Iniciar Sesión</h2>

            <p className="login-subtitle">
              Accede a tu cuenta para continuar
            </p>

            <form onSubmit={handleSubmit}>

              <div className="login-input-group">

                <label htmlFor="email">
                  Correo Electrónico
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

              </div>

              <div className="login-input-group">

                <label htmlFor="password">
                  Contraseña
                </label>

                <div className="password-container">

                  <input
                    id="password"
                    type={mostrarPassword ? 'text' : 'password'}
                    placeholder="Ingresa tu contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <button
                    type="button"
                    className="show-password"
                    onClick={() => setMostrarPassword(!mostrarPassword)}
                  >
                    {mostrarPassword ? 'Ocultar' : 'Ver'}
                  </button>

                </div>

              </div>

              <div className="login-options">

                <label className="remember-option">

                  <input
                    type="checkbox"
                    checked={recordar}
                    onChange={(e) => setRecordar(e.target.checked)}
                  />

                  Recordarme

                </label>

                <a href="#recuperar">
                  ¿Olvidaste tu contraseña?
                </a>

              </div>

              <button
                type="submit"
                className="btn-huellitas login-button"
              >
                Iniciar Sesión
              </button>

              {mensaje && (
                <p className="login-feedback">
                  {mensaje}
                </p>
              )}

            </form>

            <div className="login-register">

              ¿Aún no tienes una cuenta?

              <Link to="/register">
                Regístrate aquí
              </Link>

            </div>

          </div>

        </section>

      </main>

      {/* Pie de página */}
      <footer className="login-footer">

        <div className="footer-paw">🐾</div>

        <div>
          <p>
            Juntos construimos un mundo más compasivo para ellos.
          </p>

          <strong>
            ¡Gracias por ser parte del cambio!
          </strong>
        </div>

        <div className="footer-social">
          <span>f</span>
          <span>◎</span>
          <span>✉</span>
        </div>

      </footer>

    </div>

  )
}

export default Login