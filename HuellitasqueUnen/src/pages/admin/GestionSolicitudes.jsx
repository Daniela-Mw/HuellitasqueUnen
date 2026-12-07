
import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'

function GestionSolicitudes() {
  const [solicitudes, setSolicitudes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('Todos')
  const [solicitudSeleccionada, setSolicitudSeleccionada] = useState(null)
  const [actualizandoId, setActualizandoId] = useState(null)

  // Obtener token de autenticación
  const obtenerToken = () => {
    return (
      localStorage.getItem('token') ||
      sessionStorage.getItem('token')
    )
  }

  // Consultar solicitudes
  const cargarSolicitudes = async () => {
    try {
      setCargando(true)
      setError('')

      const token = obtenerToken()

      if (!token) {
        throw new Error('No se encontró el token de administrador.')
      }

      const respuesta = await api.get('/solicitudes-adopcion', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setSolicitudes(
        Array.isArray(respuesta.data)
          ? respuesta.data
          : respuesta.data.datos || []
      )

    } catch (err) {
      console.error('Error al consultar solicitudes:', err)

      setError(
        err.response?.data?.mensaje ||
        err.message ||
        'No fue posible cargar las solicitudes.'
      )
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarSolicitudes()
  }, [])

  // Cambiar estado de una solicitud
  const cambiarEstado = async (solicitud, nuevoEstado) => {
    const accion = nuevoEstado === 'Aprobada' ? 'aprobar' : 'rechazar'

    const confirmar = window.confirm(
      `¿Estás segura de que deseas ${accion} la solicitud #${solicitud.id_soli} de ${solicitud.adopt_nombre_completo} para ${solicitud.masc_nombre}?`
    )

    if (!confirmar) return

    try {
      setActualizandoId(solicitud.id_soli)
      setError('')
      setMensaje('')

      const token = obtenerToken()

      if (!token) {
        throw new Error('No se encontró el token de administrador.')
      }

      // Enviar todos los datos necesarios para conservar
      // el adoptante, la mascota y la fecha originales.
      const datosActualizados = {
        id_adopt: solicitud.id_adopt,
        id_masc: solicitud.id_masc,
        soli_estado: nuevoEstado,
        soli_fecha: solicitud.soli_fecha
          ? String(solicitud.soli_fecha).slice(0, 10)
          : null
      }

      await api.put(
        `/solicitudes-adopcion/${solicitud.id_soli}`,
        datosActualizados,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      // Actualizar la lista sin volver a modificar otros registros
      setSolicitudes((anteriores) =>
        anteriores.map((item) =>
          item.id_soli === solicitud.id_soli
            ? { ...item, soli_estado: nuevoEstado }
            : item
        )
      )

      // Actualizar también los detalles si están abiertos
      setSolicitudSeleccionada((anterior) =>
        anterior && anterior.id_soli === solicitud.id_soli
          ? { ...anterior, soli_estado: nuevoEstado }
          : anterior
      )

      setMensaje(
        `La solicitud #${solicitud.id_soli} fue ${nuevoEstado.toLowerCase()} correctamente.`
      )

    } catch (err) {
      console.error('Error al cambiar el estado:', err)

      setError(
        err.response?.data?.mensaje ||
        'No fue posible actualizar la solicitud. Inténtalo nuevamente.'
      )
    } finally {
      setActualizandoId(null)
    }
  }

  // Formatear fecha
  const formatearFecha = (fecha) => {
    if (!fecha) return 'Sin fecha'

    const fechaLocal = new Date(fecha)

    if (Number.isNaN(fechaLocal.getTime())) {
      return 'Fecha no disponible'
    }

    return fechaLocal.toLocaleDateString('es-CO', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    })
  }

  // Filtrar solicitudes
  const solicitudesFiltradas = useMemo(() => {
    return solicitudes.filter((solicitud) => {
      const texto = busqueda.toLowerCase().trim()

      const coincideBusqueda =
        String(solicitud.id_soli).includes(texto) ||
        (solicitud.adopt_nombre_completo || '').toLowerCase().includes(texto) ||
        (solicitud.masc_nombre || '').toLowerCase().includes(texto) ||
        (solicitud.adopt_correo || '').toLowerCase().includes(texto)

      const coincideEstado =
        filtroEstado === 'Todos' ||
        solicitud.soli_estado === filtroEstado

      return coincideBusqueda && coincideEstado
    })
  }, [solicitudes, busqueda, filtroEstado])

  // Estadísticas
  const totalSolicitudes = solicitudes.length

  const pendientes = solicitudes.filter(
    (solicitud) => solicitud.soli_estado === 'Pendiente'
  ).length

  const aprobadas = solicitudes.filter(
    (solicitud) => solicitud.soli_estado === 'Aprobada'
  ).length

  const rechazadas = solicitudes.filter(
    (solicitud) => solicitud.soli_estado === 'Rechazada'
  ).length

  // Fotografía de la mascota
  const obtenerFotografia = (fotografia) => {
    if (!fotografia) return null

    if (fotografia.startsWith('http')) {
      return fotografia
    }

    return `http://localhost:3000${fotografia.startsWith('/') ? '' : '/'}${fotografia}`
  }

  // Botones para aprobar y rechazar
  const accionesSolicitud = (solicitud) => {
    if (solicitud.soli_estado !== 'Pendiente') {
      return (
        <span className="solicitud-accion-finalizada">
          Solicitud resuelta
        </span>
      )
    }

    const actualizando = actualizandoId === solicitud.id_soli

    return (
      <div className="solicitud-acciones">
        <button
          type="button"
          className="solicitud-btn-aprobar"
          disabled={actualizando}
          onClick={() => cambiarEstado(solicitud, 'Aprobada')}
        >
          <i className="bi bi-check-circle"></i>
          {actualizando ? 'Actualizando...' : 'Aprobar'}
        </button>

        <button
          type="button"
          className="solicitud-btn-rechazar"
          disabled={actualizando}
          onClick={() => cambiarEstado(solicitud, 'Rechazada')}
        >
          <i className="bi bi-x-circle"></i>
          Rechazar
        </button>
      </div>
    )
  }

  return (
    <div className="gestion-solicitudes">

      <div className="gestion-encabezado">
        <div>
          <span className="gestion-etiqueta">ADMINISTRACIÓN</span>
          <h1>Gestión de solicitudes</h1>
          <p>
            Consulta y administra las solicitudes de adopción
            recibidas en Huellitas que Unen.
          </p>
        </div>

        <button
          type="button"
          className="gestion-btn-actualizar"
          onClick={cargarSolicitudes}
          disabled={cargando || actualizandoId !== null}
        >
          <i className="bi bi-arrow-clockwise"></i>
          Actualizar
        </button>
      </div>

      {error && (
        <div className="gestion-error">
          <i className="bi bi-exclamation-circle"></i>
          {error}
        </div>
      )}

      {mensaje && (
        <div className="gestion-mensaje-exito">
          <i className="bi bi-check-circle"></i>
          {mensaje}
        </div>
      )}

      <div className="gestion-estadisticas">

        <div className="gestion-tarjeta">
          <div className="gestion-tarjeta-icono morado">
            <i className="bi bi-file-earmark-text"></i>
          </div>
          <div>
            <span>Total de solicitudes</span>
            <strong>{cargando ? '...' : totalSolicitudes}</strong>
          </div>
        </div>

        <div className="gestion-tarjeta">
          <div className="gestion-tarjeta-icono amarillo">
            <i className="bi bi-clock-history"></i>
          </div>
          <div>
            <span>Pendientes</span>
            <strong>{cargando ? '...' : pendientes}</strong>
          </div>
        </div>

        <div className="gestion-tarjeta">
          <div className="gestion-tarjeta-icono verde">
            <i className="bi bi-check-circle"></i>
          </div>
          <div>
            <span>Aprobadas</span>
            <strong>{cargando ? '...' : aprobadas}</strong>
          </div>
        </div>

        <div className="gestion-tarjeta">
          <div className="gestion-tarjeta-icono rosa">
            <i className="bi bi-x-circle"></i>
          </div>
          <div>
            <span>Rechazadas</span>
            <strong>{cargando ? '...' : rechazadas}</strong>
          </div>
        </div>

      </div>

      <div className="gestion-contenedor">

        <div className="gestion-contenedor-encabezado">
          <div>
            <h2>Solicitudes registradas</h2>
            <p>Listado general de solicitudes de adopción.</p>
          </div>
        </div>

        <div className="gestion-filtros">

          <div className="gestion-busqueda">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Buscar por adoptante, mascota o correo..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="gestion-filtro-select"
          >
            <option value="Todos">Todos los estados</option>
            <option value="Pendiente">Pendientes</option>
            <option value="Aprobada">Aprobadas</option>
            <option value="Rechazada">Rechazadas</option>
          </select>

        </div>

        {cargando ? (
          <div className="gestion-cargando">
            <div className="spinner-border" role="status"></div>
            <p>Cargando solicitudes...</p>
          </div>
        ) : solicitudesFiltradas.length === 0 ? (
          <div className="gestion-vacio">
            <i className="bi bi-inbox"></i>
            <h3>No se encontraron solicitudes</h3>
            <p>
              No hay solicitudes que coincidan con los filtros seleccionados.
            </p>
          </div>
        ) : (
          <div className="gestion-tabla-contenedor">
            <table className="gestion-tabla">
              <thead>
                <tr>
                  <th>N.º</th>
                  <th>Adoptante</th>
                  <th>Mascota</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {solicitudesFiltradas.map((solicitud) => (
                  <tr key={solicitud.id_soli}>
                    <td>#{solicitud.id_soli}</td>

                    <td>
                      <div className="solicitud-adoptante">
                        <strong>
                          {solicitud.adopt_nombre_completo}
                        </strong>
                        <span>{solicitud.adopt_correo}</span>
                      </div>
                    </td>

                    <td>
                      <div className="solicitud-mascota">
                        {solicitud.masc_fotografia ? (
                          <img
                            src={obtenerFotografia(solicitud.masc_fotografia)}
                            alt={solicitud.masc_nombre}
                          />
                        ) : (
                          <div className="solicitud-sin-foto">
                            <i className="bi bi-image"></i>
                          </div>
                        )}

                        <div>
                          <strong>{solicitud.masc_nombre}</strong>
                          <span>
                            {solicitud.especie_masc} · {solicitud.raza_nombre}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>{formatearFecha(solicitud.soli_fecha)}</td>

                    <td>
                      <span
                        className={`solicitud-estado ${solicitud.soli_estado?.toLowerCase()}`}
                      >
                        {solicitud.soli_estado}
                      </span>
                    </td>

                    <td>
                      <div className="solicitud-acciones-columna">
                        <button
                          type="button"
                          className="gestion-btn-ver"
                          onClick={() => setSolicitudSeleccionada(solicitud)}
                        >
                          <i className="bi bi-eye"></i>
                          Ver detalles
                        </button>

                        {accionesSolicitud(solicitud)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="gestion-pie-tabla">
          Mostrando {solicitudesFiltradas.length} de {totalSolicitudes} solicitudes
        </div>

      </div>

      {solicitudSeleccionada && (
        <div
          className="gestion-modal-fondo"
          onClick={() => setSolicitudSeleccionada(null)}
        >
          <div
            className="gestion-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gestion-modal-encabezado">
              <div>
                <span className="gestion-etiqueta">DETALLES</span>
                <h2>Solicitud #{solicitudSeleccionada.id_soli}</h2>
              </div>

              <button
                type="button"
                onClick={() => setSolicitudSeleccionada(null)}
                className="gestion-modal-cerrar"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="solicitud-detalle-mascota">
              {solicitudSeleccionada.masc_fotografia && (
                <img
                  src={obtenerFotografia(solicitudSeleccionada.masc_fotografia)}
                  alt={solicitudSeleccionada.masc_nombre}
                />
              )}

              <div>
                <h3>{solicitudSeleccionada.masc_nombre}</h3>
                <p>
                  {solicitudSeleccionada.especie_masc} ·
                  {' '}{solicitudSeleccionada.raza_nombre}
                </p>
              </div>
            </div>

            <div className="solicitud-detalle-seccion">
              <h3>Información del adoptante</h3>

              <p>
                <strong>Nombre:</strong>
                {' '}{solicitudSeleccionada.adopt_nombre_completo}
              </p>

              <p>
                <strong>Correo:</strong>
                {' '}{solicitudSeleccionada.adopt_correo}
              </p>

              <p>
                <strong>Teléfono:</strong>
                {' '}{solicitudSeleccionada.adopt_telefono || 'No registrado'}
              </p>
            </div>

            <div className="solicitud-detalle-seccion">
              <h3>Información de la solicitud</h3>

              <p>
                <strong>Fecha:</strong>
                {' '}{formatearFecha(solicitudSeleccionada.soli_fecha)}
              </p>

              <p>
                <strong>Estado:</strong>
                {' '}{solicitudSeleccionada.soli_estado}
              </p>

              <p>
                <strong>Estado de la mascota:</strong>
                {' '}{solicitudSeleccionada.masc_estado_adop}
              </p>
            </div>

            <div className="gestion-modal-acciones">
              {accionesSolicitud(solicitudSeleccionada)}

              <button
                type="button"
                className="gestion-btn-cancelar"
                onClick={() => setSolicitudSeleccionada(null)}
              >
                Cerrar
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default GestionSolicitudes
