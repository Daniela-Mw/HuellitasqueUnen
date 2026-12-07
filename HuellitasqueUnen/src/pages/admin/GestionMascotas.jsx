
import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'

function GestionMascotas() {
  const [mascotas, setMascotas] = useState([])
  const [razas, setRazas] = useState([])
  const [rescatistas, setRescatistas] = useState([])

  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')
  const [errorEdicion, setErrorEdicion] = useState('')

  const [busqueda, setBusqueda] = useState('')
  const [filtroEspecie, setFiltroEspecie] = useState('Todas')
  const [filtroEstado, setFiltroEstado] = useState('Todos')

  const [mascotaSeleccionada, setMascotaSeleccionada] = useState(null)
  const [mascotaEditando, setMascotaEditando] = useState(null)

  const [formulario, setFormulario] = useState({
    masc_nombre: '',
    masc_genero: 'Macho',
    masc_valor_edad: '',
    masc_unidad_edad: 'Mes',
    masc_estado_salud: 'Sano',
    masc_tamano: 'Mediano',
    masc_esterilizado: 'Sin esterilizar',
    masc_estado_adop: 'Disponible',
    masc_fecha_adopcion: '',
    masc_descripcion: '',
    id_raza: '',
    masc_raza_otra: '',
    id_resc: '',
    id_adopt: '',
    masc_fotografia: '',
    especie_masc: 'Perro'
  })

  const obtenerToken = () => {
    return (
      localStorage.getItem('token') ||
      sessionStorage.getItem('token')
    )
  }

  // Consultar mascotas, razas y rescatistas
  useEffect(() => {
    const cargarInformacion = async () => {
      try {
        setCargando(true)
        setError('')

        const token = obtenerToken()

        if (!token) {
          throw new Error('No se encontró el token de administrador.')
        }

        const configuracion = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

        const [respuestaMascotas, respuestaRazas, respuestaRescatistas] =
          await Promise.all([
            api.get('/mascotas', configuracion),
            api.get('/razas', configuracion),
            api.get('/rescatistas', configuracion)
          ])

        const resultadoMascotas = respuestaMascotas.data
        const resultadoRazas = respuestaRazas.data
        const resultadoRescatistas = respuestaRescatistas.data

        setMascotas(
          resultadoMascotas.datos || resultadoMascotas
        )

        setRazas(
          resultadoRazas.datos || resultadoRazas
        )

        setRescatistas(
          resultadoRescatistas.datos || resultadoRescatistas
        )

      } catch (error) {
        console.error('Error al cargar información:', error)

        setError(
          error.response?.data?.mensaje ||
          error.message ||
          'No se pudo cargar la información.'
        )
      } finally {
        setCargando(false)
      }
    }

    cargarInformacion()
  }, [])

  // Obtener fotografía
  const obtenerFotografia = (ruta) => {
    if (!ruta) return null

    if (ruta.startsWith('http')) {
      return ruta
    }

    return `http://localhost:3000${ruta.startsWith('/') ? '' : '/'}${ruta}`
  }

  // Obtener edad
  const obtenerEdad = (mascota) => {
    if (
      mascota.masc_valor_edad === null ||
      mascota.masc_valor_edad === undefined
    ) {
      return 'No registrada'
    }

    const unidad = mascota.masc_unidad_edad || ''

    return `${mascota.masc_valor_edad} ${unidad}${mascota.masc_valor_edad === 1 ? '' : 's'}`
  }

  // Filtrar mascotas
  const mascotasFiltradas = useMemo(() => {
    return mascotas.filter((mascota) => {
      const texto = busqueda.toLowerCase()

      const coincideBusqueda =
        (mascota.masc_nombre || '').toLowerCase().includes(texto) ||
        (mascota.raza_nombre || '').toLowerCase().includes(texto) ||
        (mascota.resc_nombre_completo || '').toLowerCase().includes(texto)

      const coincideEspecie =
        filtroEspecie === 'Todas' ||
        mascota.especie_masc === filtroEspecie

      const coincideEstado =
        filtroEstado === 'Todos' ||
        mascota.masc_estado_adop === filtroEstado

      return coincideBusqueda && coincideEspecie && coincideEstado
    })
  }, [mascotas, busqueda, filtroEspecie, filtroEstado])

  // Estadísticas
  const totalPerros = mascotas.filter(
    (mascota) => mascota.especie_masc === 'Perro'
  ).length

  const totalGatos = mascotas.filter(
    (mascota) => mascota.especie_masc === 'Gato'
  ).length

  const totalDisponibles = mascotas.filter(
    (mascota) => mascota.masc_estado_adop === 'Disponible'
  ).length

  const totalAdoptados = mascotas.filter(
    (mascota) => mascota.masc_estado_adop === 'Adoptado'
  ).length

  // Razas correspondientes a la especie seleccionada
  const razasFiltradas = razas.filter(
    (raza) => raza.especie_masc === formulario.especie_masc
  )

  // Crear nombre completo del rescatista
  const obtenerNombreRescatista = (rescatista) => {
    return [
      rescatista.pers_primer_nombre,
      rescatista.pers_segundo_nombre,
      rescatista.pers_primer_apellido,
      rescatista.pers_segundo_apellido
    ]
      .filter(Boolean)
      .join(' ')
  }

  // Abrir formulario de edición
  const abrirEdicion = (mascota) => {
    setErrorEdicion('')

    setFormulario({
      masc_nombre: mascota.masc_nombre || '',
      masc_genero: mascota.masc_genero || 'Macho',
      masc_valor_edad: mascota.masc_valor_edad ?? '',
      masc_unidad_edad: mascota.masc_unidad_edad || 'Mes',
      masc_estado_salud: mascota.masc_estado_salud || 'Sano',
      masc_tamano: mascota.masc_tamano || 'Mediano',
      masc_esterilizado: mascota.masc_esterilizado || 'Sin esterilizar',
      masc_estado_adop: mascota.masc_estado_adop || 'Disponible',
      masc_fecha_adopcion: mascota.masc_fecha_adopcion
        ? String(mascota.masc_fecha_adopcion).slice(0, 10)
        : '',
      masc_descripcion: mascota.masc_descripcion || '',
      id_raza: String(mascota.id_raza || ''),
      masc_raza_otra: mascota.masc_raza_otra || '',
      id_resc: String(mascota.id_resc || ''),
      id_adopt: mascota.id_adopt ?? '',
      masc_fotografia: mascota.masc_fotografia || '',
      especie_masc: mascota.especie_masc || 'Perro'
    })

    setMascotaSeleccionada(null)
    setMascotaEditando(mascota)
  }

  // Cambiar campos del formulario
  const cambiarCampo = (e) => {
    const { name, value } = e.target

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }))
  }

  // Guardar cambios
  const guardarCambios = async (e) => {
    e.preventDefault()

    try {
      setGuardando(true)
      setErrorEdicion('')

      const token = obtenerToken()

      if (!token) {
        throw new Error('No se encontró el token de administrador.')
      }

      if (!formulario.id_raza || !formulario.id_resc) {
        throw new Error('Debes seleccionar una raza y un rescatista.')
      }

      const datos = {
        masc_nombre: formulario.masc_nombre.trim(),
        masc_genero: formulario.masc_genero,
        masc_valor_edad:
          formulario.masc_valor_edad === ''
            ? null
            : Number(formulario.masc_valor_edad),
        masc_unidad_edad:
          formulario.masc_valor_edad === ''
            ? null
            : formulario.masc_unidad_edad,
        masc_estado_salud: formulario.masc_estado_salud,
        masc_tamano: formulario.masc_tamano,
        masc_esterilizado: formulario.masc_esterilizado,
        masc_estado_adop: formulario.masc_estado_adop,
        masc_fecha_adopcion: formulario.masc_fecha_adopcion || null,
        masc_descripcion: formulario.masc_descripcion.trim() || null,
        id_raza: Number(formulario.id_raza),
        masc_raza_otra: formulario.masc_raza_otra.trim() || null,
        id_resc: Number(formulario.id_resc),
        id_adopt: formulario.id_adopt || null,

        // Conserva la fotografía que ya tiene registrada la mascota
        masc_fotografia: formulario.masc_fotografia || null
      }

      await api.put(
        `/mascotas/${mascotaEditando.id_masc}`,
        datos,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      // Actualizar listado desde la base de datos
      const respuesta = await api.get('/mascotas', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const resultado = respuesta.data
      setMascotas(resultado.datos || resultado)

      setMascotaEditando(null)

      alert('La información de la mascota se actualizó correctamente.')

    } catch (error) {
      console.error('Error al actualizar mascota:', error)

      setErrorEdicion(
        error.response?.data?.mensaje ||
        error.message ||
        'No se pudieron guardar los cambios.'
      )
    } finally {
      setGuardando(false)
    }
  }

  // Eliminar mascota
  const eliminarMascota = async (mascota) => {
    const confirmar = window.confirm(
      `¿Estás segura de que deseas eliminar a ${mascota.masc_nombre}? Esta acción no se puede deshacer.`
    )

    if (!confirmar) return

    try {
      const token = obtenerToken()

      if (!token) {
        throw new Error('No se encontró el token de administrador.')
      }

      await api.delete(`/mascotas/${mascota.id_masc}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      // Actualizar el listado sin recargar la página
      setMascotas((anterior) =>
        anterior.filter((item) => item.id_masc !== mascota.id_masc)
      )

      // Cerrar ventanas si estaban abiertas para esa mascota
      if (mascotaSeleccionada?.id_masc === mascota.id_masc) {
        setMascotaSeleccionada(null)
      }

      if (mascotaEditando?.id_masc === mascota.id_masc) {
        setMascotaEditando(null)
      }

      alert('La mascota se eliminó correctamente.')

    } catch (error) {
      console.error('Error al eliminar mascota:', error)

      alert(
        error.response?.data?.mensaje ||
        'No se pudo eliminar la mascota. Verifica si tiene registros relacionados.'
      )
    }
  }


  return (
    <div className="gestion-mascotas">

      {/* Encabezado */}
      <div className="gestion-encabezado">
        <div>
          <span className="gestion-etiqueta">ADMINISTRACIÓN</span>
          <h2>Gestión de mascotas</h2>
          <p>
            Consulta y administra las mascotas registradas en Huellitas que Unen.
          </p>
        </div>

        <div className="gestion-icono">
          <i className="bi bi-heart-fill"></i>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="gestion-estadisticas">

        <div className="gestion-card">
          <div className="gestion-card-icono azul">
            <i className="bi bi-heart"></i>
          </div>
          <div>
            <span>Total de mascotas</span>
            <h3>{cargando ? '...' : mascotas.length}</h3>
          </div>
        </div>

        <div className="gestion-card">
          <div className="gestion-card-icono verde">
            <i className="bi bi-check-circle"></i>
          </div>
          <div>
            <span>Disponibles</span>
            <h3>{cargando ? '...' : totalDisponibles}</h3>
          </div>
        </div>

        <div className="gestion-card">
          <div className="gestion-card-icono naranja">
            <i className="bi bi-house-heart"></i>
          </div>
          <div>
            <span>Adoptados</span>
            <h3>{cargando ? '...' : totalAdoptados}</h3>
          </div>
        </div>

        <div className="gestion-card">
          <div className="gestion-card-icono rojo">
            <i className="bi bi-clipboard-heart"></i>
          </div>
          <div>
            <span>Perros y gatos</span>
            <h3>
              {cargando ? '...' : `${totalPerros} / ${totalGatos}`}
            </h3>
          </div>
        </div>

      </div>

      {/* Contenido */}
      <div className="gestion-contenido">

        <div className="gestion-tabla-encabezado">
          <div>
            <h3>Mascotas registradas</h3>
            <p>Listado general de mascotas de la plataforma</p>
          </div>

          <span className="gestion-total">
            {mascotasFiltradas.length} mascotas
          </span>
        </div>

        {/* Filtros */}
        <div className="gestion-filtros">

          <div className="gestion-buscador">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Buscar por nombre, raza o rescatista..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <select
            value={filtroEspecie}
            onChange={(e) => setFiltroEspecie(e.target.value)}
          >
            <option value="Todas">Todas las especies</option>
            <option value="Perro">Perros</option>
            <option value="Gato">Gatos</option>
          </select>

          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
          >
            <option value="Todos">Todos los estados</option>
            <option value="Disponible">Disponible</option>
            <option value="En proceso">En proceso</option>
            <option value="Adoptado">Adoptado</option>
            <option value="No disponible">No disponible</option>
          </select>

        </div>

        {/* Resultados */}
        {cargando ? (
          <div className="gestion-mensaje">
            <i className="bi bi-arrow-repeat"></i>
            <p>Cargando mascotas...</p>
          </div>
        ) : error ? (
          <div className="gestion-mensaje error">
            <i className="bi bi-exclamation-circle"></i>
            <p>{error}</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="gestion-tabla">
              <thead>
                <tr>
                  <th>MASCOTA</th>
                  <th>ESPECIE Y RAZA</th>
                  <th>RESCATISTA</th>
                  <th>ESTADO DE ADOPCIÓN</th>
                  <th>ACCIONES</th>
                </tr>
              </thead>

              <tbody>
                {mascotasFiltradas.length > 0 ? (
                  mascotasFiltradas.map((mascota) => (
                    <tr key={mascota.id_masc}>
                      <td>
                        <div className="gestion-persona">
                          <div className="mascota-avatar">
                            {mascota.masc_fotografia ? (
                              <img
                                src={obtenerFotografia(mascota.masc_fotografia)}
                                alt={mascota.masc_nombre}
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none'
                                }}
                              />
                            ) : (
                              <i className="bi bi-image"></i>
                            )}
                          </div>

                          <div>
                            <strong>{mascota.masc_nombre}</strong>
                            <small>ID: {mascota.id_masc}</small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <strong>{mascota.especie_masc}</strong>
                        <small className="mascota-dato-secundario">
                          {mascota.raza_nombre}
                        </small>
                      </td>

                      <td>
                        <strong>
                          {mascota.resc_nombre_completo || 'Sin información'}
                        </strong>
                        <small className="mascota-dato-secundario">
                          {mascota.resc_zona || 'Zona no registrada'}
                        </small>
                      </td>

                      <td>
                        <span className={`mascota-estado ${mascota.masc_estado_adop?.toLowerCase().replaceAll(' ', '-')}`}>
                          {mascota.masc_estado_adop}
                        </span>
                      </td>

                      <td>
                        <div className="gestion-acciones-mascota">
                          <button
                            type="button"
                            className="gestion-btn-editar"
                            onClick={() => setMascotaSeleccionada(mascota)}
                          >

                          <button
                             type="button"
                             className="gestion-btn-eliminar"
                             onClick={() => eliminarMascota(mascota)}
                          >
                             <i className="bi bi-trash"></i>
                             Eliminar
                          </button>

                            <i className="bi bi-eye"></i>
                            Ver detalles
                          </button>

                          <button
                            type="button"
                            className="gestion-btn-editar"
                            onClick={() => abrirEdicion(mascota)}
                          >
                            <i className="bi bi-pencil-square"></i>
                            Editar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="gestion-sin-resultados">
                      <i className="bi bi-search"></i>
                      <p>No se encontraron mascotas.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>

      <div className="gestion-pie">
        <i className="bi bi-shield-check"></i>
        Información de mascotas de Huellitas que Unen.
      </div>

      {/* Ventana de detalles */}
      {mascotaSeleccionada && (
        <div
          className="gestion-modal-fondo"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setMascotaSeleccionada(null)
            }
          }}
        >
          <div className="gestion-modal">

            <div className="gestion-modal-encabezado">
              <div>
                <span className="gestion-etiqueta">INFORMACIÓN</span>
                <h3>Detalles de la mascota</h3>
                <p>Información registrada en la plataforma.</p>
              </div>

              <button
                type="button"
                className="gestion-modal-cerrar"
                onClick={() => setMascotaSeleccionada(null)}
                aria-label="Cerrar"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="mascota-detalle">

              {mascotaSeleccionada.masc_fotografia && (
                <img
                  className="mascota-detalle-foto"
                  src={obtenerFotografia(mascotaSeleccionada.masc_fotografia)}
                  alt={mascotaSeleccionada.masc_nombre}
                />
              )}

              <h3>{mascotaSeleccionada.masc_nombre}</h3>
              <p>
                {mascotaSeleccionada.especie_masc} · {mascotaSeleccionada.raza_nombre}
              </p>

              <div className="mascota-detalle-grid">
                <div>
                  <span>Género</span>
                  <strong>{mascotaSeleccionada.masc_genero}</strong>
                </div>

                <div>
                  <span>Edad</span>
                  <strong>{obtenerEdad(mascotaSeleccionada)}</strong>
                </div>

                <div>
                  <span>Tamaño</span>
                  <strong>{mascotaSeleccionada.masc_tamano}</strong>
                </div>

                <div>
                  <span>Estado de salud</span>
                  <strong>{mascotaSeleccionada.masc_estado_salud}</strong>
                </div>

                <div>
                  <span>Esterilización</span>
                  <strong>{mascotaSeleccionada.masc_esterilizado}</strong>
                </div>

                <div>
                  <span>Estado de adopción</span>
                  <strong>{mascotaSeleccionada.masc_estado_adop}</strong>
                </div>

                <div>
                  <span>Rescatista</span>
                  <strong>{mascotaSeleccionada.resc_nombre_completo || 'No registrado'}</strong>
                </div>

                <div>
                  <span>Teléfono del rescatista</span>
                  <strong>{mascotaSeleccionada.resc_telefono || 'No registrado'}</strong>
                </div>

                <div>
                  <span>Zona</span>
                  <strong>{mascotaSeleccionada.resc_zona || 'No registrada'}</strong>
                </div>
              </div>

              <div className="mascota-descripcion">
                <span>Descripción</span>
                <p>
                  {mascotaSeleccionada.masc_descripcion || 'Sin descripción registrada.'}
                </p>
              </div>

            </div>

            <div className="gestion-modal-acciones">
              <button
                type="button"
                className="gestion-btn-cancelar"
                onClick={() => setMascotaSeleccionada(null)}
              >
                Cerrar
              </button>

              <button
                type="button"
                className="gestion-btn-editar"
                onClick={() => abrirEdicion(mascotaSeleccionada)}
              >
                <i className="bi bi-pencil-square"></i>
                Editar mascota
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Ventana de edición */}
      {mascotaEditando && (
        <div
          className="gestion-modal-fondo"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !guardando) {
              setMascotaEditando(null)
            }
          }}
        >
          <div className="gestion-modal gestion-modal-edicion">

            <div className="gestion-modal-encabezado">
              <div>
                <span className="gestion-etiqueta">ADMINISTRACIÓN</span>
                <h3>Editar mascota</h3>
                <p>Modifica la información registrada de esta mascota.</p>
              </div>

              <button
                type="button"
                className="gestion-modal-cerrar"
                onClick={() => !guardando && setMascotaEditando(null)}
                aria-label="Cerrar"
                disabled={guardando}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <form onSubmit={guardarCambios} className="gestion-formulario">

              {errorEdicion && (
                <div className="gestion-error-edicion">
                  <i className="bi bi-exclamation-circle"></i>
                  {errorEdicion}
                </div>
              )}

              <div className="gestion-form-grid">

                <div className="gestion-campo">
                  <label>Nombre de la mascota *</label>
                  <input
                    type="text"
                    name="masc_nombre"
                    value={formulario.masc_nombre}
                    onChange={cambiarCampo}
                    maxLength="100"
                    required
                  />
                </div>

                <div className="gestion-campo">
                  <label>Especie *</label>
                  <select
                    name="especie_masc"
                    value={formulario.especie_masc}
                    onChange={(e) => {
                      setFormulario((anterior) => ({
                        ...anterior,
                        especie_masc: e.target.value,
                        id_raza: ''
                      }))
                    }}
                    required
                  >
                    <option value="Perro">Perro</option>
                    <option value="Gato">Gato</option>
                  </select>
                </div>

                <div className="gestion-campo">
                  <label>Raza *</label>
                  <select
                    name="id_raza"
                    value={formulario.id_raza}
                    onChange={cambiarCampo}
                    required
                  >
                    <option value="">Selecciona una raza</option>
                    {razasFiltradas.map((raza) => (
                      <option
                        key={raza.id_raza}
                        value={raza.id_raza}
                      >
                        {raza.raza_nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="gestion-campo">
                  <label>Otra raza (si aplica)</label>
                  <input
                    type="text"
                    name="masc_raza_otra"
                    value={formulario.masc_raza_otra}
                    onChange={cambiarCampo}
                    maxLength="100"
                  />
                </div>

                <div className="gestion-campo">
                  <label>Género *</label>
                  <select
                    name="masc_genero"
                    value={formulario.masc_genero}
                    onChange={cambiarCampo}
                    required
                  >
                    <option value="Macho">Macho</option>
                    <option value="Hembra">Hembra</option>
                  </select>
                </div>

                <div className="gestion-campo">
                  <label>Edad</label>
                  <input
                    type="number"
                    name="masc_valor_edad"
                    value={formulario.masc_valor_edad}
                    onChange={cambiarCampo}
                    min="0"
                    step="1"
                  />
                </div>

                <div className="gestion-campo">
                  <label>Unidad de edad</label>
                  <select
                    name="masc_unidad_edad"
                    value={formulario.masc_unidad_edad}
                    onChange={cambiarCampo}
                    disabled={formulario.masc_valor_edad === ''}
                  >
                    <option value="Día">Días</option>
                    <option value="Mes">Meses</option>
                    <option value="Año">Años</option>
                  </select>
                </div>

                <div className="gestion-campo">
                  <label>Tamaño *</label>
                  <select
                    name="masc_tamano"
                    value={formulario.masc_tamano}
                    onChange={cambiarCampo}
                    required
                  >
                    <option value="Pequeño">Pequeño</option>
                    <option value="Mediano">Mediano</option>
                    <option value="Grande">Grande</option>
                  </select>
                </div>

                <div className="gestion-campo">
                  <label>Estado de salud *</label>
                  <select
                    name="masc_estado_salud"
                    value={formulario.masc_estado_salud}
                    onChange={cambiarCampo}
                    required
                  >
                    <option value="Sano">Sano</option>
                    <option value="Enfermo">Enfermo</option>
                    <option value="En tratamiento">En tratamiento</option>
                    <option value="Recuperacion">Recuperación</option>
                  </select>
                </div>

                <div className="gestion-campo">
                  <label>Esterilización *</label>
                  <select
                    name="masc_esterilizado"
                    value={formulario.masc_esterilizado}
                    onChange={cambiarCampo}
                    required
                  >
                    <option value="Esterilizado">Esterilizado</option>
                    <option value="Sin esterilizar">Sin esterilizar</option>
                  </select>
                </div>

                <div className="gestion-campo">
                  <label>Estado de adopción *</label>
                  <select
                    name="masc_estado_adop"
                    value={formulario.masc_estado_adop}
                    onChange={cambiarCampo}
                    required
                  >
                    <option value="Disponible">Disponible</option>
                    <option value="En proceso">En proceso</option>
                    <option value="Adoptado">Adoptado</option>
                    <option value="No disponible">No disponible</option>
                  </select>
                </div>

                <div className="gestion-campo">
                  <label>Fecha de adopción</label>
                  <input
                    type="date"
                    name="masc_fecha_adopcion"
                    value={formulario.masc_fecha_adopcion}
                    onChange={cambiarCampo}
                  />
                </div>

                <div className="gestion-campo">
                  <label>Rescatista responsable *</label>
                  <select
                    name="id_resc"
                    value={formulario.id_resc}
                    onChange={cambiarCampo}
                    required
                  >
                    <option value="">Selecciona un rescatista</option>
                    {rescatistas.map((rescatista) => (
                      <option
                        key={rescatista.id_resc}
                        value={rescatista.id_resc}
                      >
                        {obtenerNombreRescatista(rescatista)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="gestion-campo gestion-campo-completo">
                  <label>Descripción</label>
                  <textarea
                    name="masc_descripcion"
                    value={formulario.masc_descripcion}
                    onChange={cambiarCampo}
                    maxLength="600"
                    rows="4"
                  />
                </div>

              </div>

              {formulario.masc_fotografia && (
                <div className="gestion-foto-conservada">
                  <span>Fotografía actual</span>
                  <img
                    src={obtenerFotografia(formulario.masc_fotografia)}
                    alt="Fotografía actual de la mascota"
                  />
                  <small>Esta fotografía se conservará al guardar los cambios.</small>
                </div>
              )}

              <div className="gestion-modal-acciones">
                <button
                  type="button"
                  className="gestion-btn-cancelar"
                  onClick={() => setMascotaEditando(null)}
                  disabled={guardando}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="gestion-btn-editar"
                  disabled={guardando}
                >
                  <i className="bi bi-check-circle"></i>
                  {guardando ? 'Guardando...' : 'Guardar cambios'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default GestionMascotas
