
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'

function MisMascotas() {
  const navigate = useNavigate()

  const [mascotas, setMascotas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [eliminando, setEliminando] = useState(null)

  // Consultar las mascotas reales del rescatista
  const obtenerMascotas = async () => {
    try {
      setCargando(true)
      setError('')

      const respuesta = await api.get('/rescatistas/mis-mascotas')

      setMascotas(Array.isArray(respuesta.data) ? respuesta.data : [])

    } catch (error) {
      console.error('Error al consultar mascotas:', error)

      setError(
        error.response?.data?.mensaje ||
        'No fue posible cargar tus mascotas. Intenta nuevamente.'
      )
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    obtenerMascotas()
  }, [])

  // Formatear la edad
  const obtenerEdad = (mascota) => {
    if (!mascota.masc_valor_edad) {
      return 'No especificada'
    }

    const unidad = mascota.masc_unidad_edad || ''

    return `${mascota.masc_valor_edad} ${unidad}`
  }

  // Obtener la dirección de la fotografía
  const obtenerImagen = (fotografia) => {
    if (!fotografia) return null

    if (
      fotografia.startsWith('http://') ||
      fotografia.startsWith('https://')
    ) {
      return fotografia
    }

    const ruta = fotografia.startsWith('/')
      ? fotografia
      : `/${fotografia}`

    return `http://localhost:3000${ruta}`
  }

  // Eliminar una mascota
  const eliminarMascota = async (id) => {
    const confirmar = window.confirm(
      '¿Estás seguro de que deseas eliminar esta publicación? Esta acción no se puede deshacer.'
    )

    if (!confirmar) return

    try {
      setEliminando(id)

      await api.delete(`/rescatistas/mis-mascotas/${id}`)

      setMascotas((actuales) =>
        actuales.filter((mascota) => mascota.id_masc !== id)
      )

      window.alert('La publicación se eliminó correctamente.')

    } catch (error) {
      console.error('Error al eliminar mascota:', error)

      window.alert(
        error.response?.data?.mensaje ||
        'No fue posible eliminar la publicación.'
      )
    } finally {
      setEliminando(null)
    }
  }

  return (
    <section className="seccion-mascotas">

      <div className="presentacion-mascotas">
        <h2>Mis mascotas publicadas</h2>

        <p>
          Consulta y administra los animalitos que has registrado
          para encontrarles un hogar.
        </p>
      </div>

      <div className="cantidad-mascotas">
        {mascotas.length} mascotas registradas
      </div>

      {cargando && (
        <p className="sin-mascotas">
          Cargando tus mascotas...
        </p>
      )}

      {!cargando && error && (
        <div className="sin-mascotas">
          <p>{error}</p>

          <button
            className="boton-mascota"
            onClick={obtenerMascotas}
          >
            Intentar nuevamente
          </button>
        </div>
      )}

      {!cargando && !error && mascotas.length > 0 && (
        <div className="galeria-mascotas">

          {mascotas.map((mascota) => (
            <article
              className="mascota-card"
              key={mascota.id_masc}
            >

              {mascota.masc_fotografia ? (
                <img
                  src={obtenerImagen(mascota.masc_fotografia)}
                  alt={mascota.masc_nombre}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              ) : (
                <div className="sin-fotografia">
                  Sin fotografía
                </div>
              )}

              <div className="mascota-informacion">

                <h3>{mascota.masc_nombre}</h3>

                <p>
                  <strong>Especie:</strong>{' '}
                  {mascota.especie_masc || 'No especificada'}
                </p>

                <p>
                  <strong>Raza:</strong>{' '}
                  {mascota.raza_nombre || mascota.masc_raza_otra || 'No especificada'}
                </p>

                <p>
                  <strong>Edad:</strong>{' '}
                  {obtenerEdad(mascota)}
                </p>

                <p>
                  <strong>Género:</strong>{' '}
                  {mascota.masc_genero || 'No especificado'}
                </p>

                <p>
                  <strong>Tamaño:</strong>{' '}
                  {mascota.masc_tamano || 'No especificado'}
                </p>

                <p>
                  <strong>Estado:</strong>{' '}
                  {mascota.masc_estado_adop || 'No especificado'}
                </p>

                <button
                  className="boton-mascota"
                  onClick={() =>
                    navigate('/rescatista/editar-mascota', {
                      state: { mascota }
                    })
                  }
                >
                  Editar información
                </button>

                <button
                  className="boton-eliminar-mascota"
                  onClick={() => eliminarMascota(mascota.id_masc)}
                  disabled={eliminando === mascota.id_masc}
                >
                  {eliminando === mascota.id_masc
                    ? 'Eliminando...'
                    : 'Eliminar publicación'}
                </button>

              </div>
            </article>
          ))}

        </div>
      )}

      {!cargando && !error && mascotas.length === 0 && (
        <p className="sin-mascotas">
          Todavía no tienes mascotas registradas.
        </p>
      )}

    </section>
  )
}

export default MisMascotas
