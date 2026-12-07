
import { useState, useEffect } from 'react'
import api from '../../services/api'

function Mascotas() {
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [mascotaSeleccionada, setMascotaSeleccionada] = useState(null)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [solicitudEnviada, setSolicitudEnviada] = useState(false)

  const [mascotas, setMascotas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  // Consultar mascotas desde MySQL mediante la API
  useEffect(() => {
    const cargarMascotas = async () => {
      try {
        setCargando(true)
        setError('')

        const respuesta = await api.get('/mascotas')

        const datos = Array.isArray(respuesta.data)
          ? respuesta.data
          : respuesta.data.mascotas || []

        // Mostrar únicamente mascotas disponibles
        const disponibles = datos.filter(
          (mascota) => mascota.masc_estado_adop === 'Disponible'
        )

        const mascotasAdaptadas = disponibles.map((mascota) => {
          const edad = mascota.masc_valor_edad
            ? `${mascota.masc_valor_edad} ${
                mascota.masc_unidad_edad || ''
              }`
            : 'Edad no especificada'

          const imagen = mascota.masc_fotografia
            ? `http://localhost:3000${mascota.masc_fotografia}`
            : mascota.especie_masc === 'Gato'
              ? 'http://localhost:3000/uploads/mascotas/luna.jpg'
              : 'http://localhost:3000/uploads/mascotas/toby.jpg'

          return {
            id: mascota.id_masc,
            nombre: mascota.masc_nombre,
            especie: mascota.especie_masc,
            edad,
            raza: mascota.raza_nombre || 'No especificada',
            ubicacion: 'No especificada',
            descripcion:
              mascota.masc_descripcion ||
              'Esta mascota está buscando una familia que le brinde mucho amor.',
            imagen
          }
        })

        setMascotas(mascotasAdaptadas)
      } catch (error) {
        console.error('Error al consultar mascotas:', error)
        setError(
          'No fue posible cargar las mascotas. Comprueba que el servidor esté funcionando.'
        )
      } finally {
        setCargando(false)
      }
    }

    cargarMascotas()
  }, [])

  const mascotasFiltradas = mascotas.filter((mascota) => {
    const coincideNombre = mascota.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase())

    const coincideCategoria =
      categoria === 'Todas' || mascota.especie === categoria

    return coincideNombre && coincideCategoria
  })

  const enviarSolicitud = (e) => {
    e.preventDefault()
    setSolicitudEnviada(true)
    setMostrarFormulario(false)
  }

  const cerrarDetalles = () => {
    setMascotaSeleccionada(null)
    setMostrarFormulario(false)
    setSolicitudEnviada(false)
  }

  return (
    <section className="seccion-mascotas">
      <div className="presentacion-mascotas">
        <div>
          <h2>🐾 Mascotas que buscan un hogar</h2>
          <p>
            Cada animalito merece una familia que lo quiera y lo cuide.
            ¡Encuentra a tu próximo compañero!
          </p>
        </div>
      </div>

      <div className="filtros-mascotas">
        <input
          type="text"
          placeholder="🔎 Buscar mascota por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="Todas">Todas las mascotas</option>
          <option value="Perro">Perros</option>
          <option value="Gato">Gatos</option>
        </select>
      </div>

      {cargando ? (
        <p>Cargando mascotas... 🐾</p>
      ) : error ? (
        <p className="sin-mascotas">{error}</p>
      ) : (
        <>
          <div className="cantidad-mascotas">
            {mascotasFiltradas.length} mascotas encontradas
          </div>

          <div className="galeria-mascotas">
            {mascotasFiltradas.map((mascota) => (
              <article className="mascota-card" key={mascota.id}>
                <img src={mascota.imagen} alt={mascota.nombre} />

                <div className="mascota-informacion">
                  <h3>{mascota.nombre} 🐾</h3>
                  <p><strong>Especie:</strong> {mascota.especie}</p>
                  <p><strong>Edad:</strong> {mascota.edad}</p>
                  <p><strong>Ubicación:</strong> {mascota.ubicacion}</p>
                  <p className="mascota-descripcion">
                    {mascota.descripcion}
                  </p>

                  <button
                    className="boton-mascota"
                    onClick={() => {
                      setMascotaSeleccionada(mascota)
                      setSolicitudEnviada(false)
                      setMostrarFormulario(false)
                    }}
                  >
                    Ver detalles
                  </button>
                </div>
              </article>
            ))}
          </div>

          {mascotasFiltradas.length === 0 && (
            <p className="sin-mascotas">
              No encontramos mascotas con esos criterios. 🐶
            </p>
          )}
        </>
      )}

      {mascotaSeleccionada && (
        <div className="modal-fondo" onClick={cerrarDetalles}>
          <div
            className="modal-mascota"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="cerrar-modal" onClick={cerrarDetalles}>
              ×
            </button>

            <img
              className="modal-imagen"
              src={mascotaSeleccionada.imagen}
              alt={mascotaSeleccionada.nombre}
            />

            <div className="modal-contenido">
              <h2>{mascotaSeleccionada.nombre} 🐾</h2>

              <p>
                <strong>Especie:</strong> {mascotaSeleccionada.especie}
              </p>
              <p>
                <strong>Edad:</strong> {mascotaSeleccionada.edad}
              </p>
              <p>
                <strong>Raza:</strong> {mascotaSeleccionada.raza}
              </p>
              <p>
                <strong>Ubicación:</strong> {mascotaSeleccionada.ubicacion}
              </p>

              <h3>Sobre mí</h3>
              <p>{mascotaSeleccionada.descripcion}</p>

              {solicitudEnviada ? (
                <div className="confirmacion-solicitud">
                  <h3>¡Gracias por tu interés! ❤️</h3>
                  <p>
                    Tu solicitud de adopción de {mascotaSeleccionada.nombre}
                    se registró como prueba en esta demostración.
                  </p>
                  <button className="boton-mascota" onClick={cerrarDetalles}>
                    Finalizar
                  </button>
                </div>
              ) : mostrarFormulario ? (
                <form className="formulario-adopcion" onSubmit={enviarSolicitud}>
                  <h3>Solicitud de adopción ❤️</h3>
                  <p>
                    Cuéntanos un poco sobre ti para iniciar el proceso de adopción.
                  </p>

                  <label>Nombre completo</label>
                  <input type="text" placeholder="Escribe tu nombre" required />

                  <label>Correo electrónico</label>
                  <input type="email" placeholder="ejemplo@correo.com" required />

                  <label>Teléfono de contacto</label>
                  <input type="tel" placeholder="Tu número de teléfono" required />

                  <label>¿Por qué deseas adoptar?</label>
                  <textarea
                    placeholder="Cuéntanos por qué quieres darle un hogar..."
                    rows="4"
                    required
                  />

                  <button className="boton-mascota" type="submit">
                    Enviar solicitud
                  </button>

                  <button
                    className="boton-volver"
                    type="button"
                    onClick={() => setMostrarFormulario(false)}
                  >
                    Volver a los detalles
                  </button>
                </form>
              ) : (
                <button
                  className="boton-mascota"
                  onClick={() => setMostrarFormulario(true)}
                >
                  ❤️ Solicitar adopción
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Mascotas
