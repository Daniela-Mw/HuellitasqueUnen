
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'

function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [recordar, setRecordar] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [cargando, setCargando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email || !password) {
      setMensaje('Por favor, completa todos los campos.')
      return
    }

    try {
      setCargando(true)
      setMensaje('')

      const respuesta = await api.post('/usuarios/login', {
        pers_correo: email.trim().toLowerCase(),
        usr_contrasena: password
      })

      const { token, usuario } = respuesta.data

     if (recordar) {
     localStorage.setItem('token', token)
     localStorage.setItem('usuario', JSON.stringify(usuario))
     } else {
     sessionStorage.setItem('token', token)
     sessionStorage.setItem('usuario', JSON.stringify(usuario))
     }

     // COMPROBACIÓN
     console.log('¿Llegó el token del servidor?', Boolean(token))
     console.log('¿Llegó el usuario del servidor?', Boolean(usuario))
     console.log('Token guardado en localStorage:', Boolean(localStorage.getItem('token')))
     console.log('Token guardado en sessionStorage:', Boolean(sessionStorage.getItem('token')))
     console.log('Dirección actual:', window.location.origin)

      setMensaje('¡Inicio de sesión exitoso! Bienvenido a Huellitas que Unen.')

      // Redireccionar según el rol
      switch (Number(usuario.id_rol)) {

        case 1:
          navigate('/admin', { replace: true })
          break

        case 2:
          navigate('/admin', { replace: true })
          break

        case 3:
          navigate('/rescatista', { replace: true })
          break

        case 4:
          navigate('/user', { replace: true })
          break

        default:
          setMensaje('Tu cuenta no tiene un rol válido.')
      }

    } catch (error) {
      if (error.response) {
        setMensaje(error.response.data.mensaje || 'No fue posible iniciar sesión.')
      } else {
        setMensaje('No fue posible conectar con el servidor. Verifica que el backend esté funcionando.')
      }
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="login-page">
      <div className="decoracion decoracion-uno"></div>
      <div className="decoracion decoracion-dos"></div>
      <div className="decoracion decoracion-tres"></div>

      <main className="login-layout">

        <section className="login-info">
          <h1>BIENVENIDO</h1>
          <h2>a nuestra comunidad</h2>

          <p className="login-description">
            Inicia sesión para continuar uniéndote a nuestra
            misión de bienestar animal y transformación de vidas.
          </p>

          <div className="login-illustration">
            <img
              src="/logo-huellitas.jpeg"
              alt="Logo de Huellitas que Unen"
              className="login-logo"
            />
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

        <section className="login-form-section">
          <div className="login-card">

            <div className="login-paw">🐾</div>

            <h2>Iniciar Sesión</h2>
            <p className="login-subtitle">
              Accede a tu cuenta para continuar
            </p>

            <form onSubmit={handleSubmit}>

              <div className="login-input-group">
                <label htmlFor="email">Correo Electrónico</label>
                <input
                  id="email"
                  type="email"
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="login-input-group">
                <label htmlFor="password">Contraseña</label>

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

                <a href="#recuperar">¿Olvidaste tu contraseña?</a>
              </div>

              <button
                type="submit"
                className="btn-huellitas login-button"
                disabled={cargando}
              >
                {cargando ? 'Ingresando...' : 'Iniciar Sesión'}
              </button>

              {mensaje && (
                <p className="login-feedback">
                  {mensaje}
                </p>
              )}

            </form>

            <div className="login-register">
              ¿Aún no tienes una cuenta?
              <Link to="/register">Regístrate aquí</Link>
            </div>

          </div>
        </section>

      </main>

      <footer className="login-footer">
        <div className="footer-paw">🐾</div>

        <div>
          <p>Juntos construimos un mundo más compasivo para ellos.</p>
          <strong>¡Gracias por ser parte del cambio!</strong>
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
