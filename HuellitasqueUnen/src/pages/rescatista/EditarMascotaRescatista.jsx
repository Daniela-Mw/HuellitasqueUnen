
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import api from '../../services/api'

const obtenerUrlFotografia = ruta => {
  if (!ruta) return ''

  if (/^https?:\/\//i.test(ruta)) {
    return ruta
  }

  const rutaLimpia = ruta.replace(/\\/g, '/').replace(/^\/+/, '')

  if (rutaLimpia.startsWith('uploads/')) {
    return `http://localhost:3000/${rutaLimpia}`
  }

  return `http://localhost:3000/uploads/mascotas/${rutaLimpia}`
}

function EditarMascotaRescatista() {
  const navigate = useNavigate()
  const location = useLocation()
  const mascotaInicial = location.state?.mascota

  const [razas, setRazas] = useState([])
  const [tipoEspecie, setTipoEspecie] = useState('')
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  const [fotografiaSeleccionada, setFotografiaSeleccionada] = useState(null)
  const [fotografiaActual, setFotografiaActual] = useState('')
  const [vistaPrevia, setVistaPrevia] = useState('')

  const [formulario, setFormulario] = useState({
    masc_nombre: '',
    masc_genero: '',
    masc_valor_edad: '',
    masc_unidad_edad: '',
    masc_estado_salud: 'Sano',
    masc_tamano: '',
    masc_esterilizado: 'Sin esterilizar',
    masc_estado_adop: 'Disponible',
    masc_fecha_adopcion: '',
    masc_descripcion: '',
    id_raza: '',
    masc_raza_otra: '',
    masc_fotografia: ''
  })

  const estadosSalud = ['Sano', 'Enfermo', 'En tratamiento']
  const estadosAdopcion = ['Disponible', 'En proceso', 'Adoptado']

  // Crear vista previa cuando se selecciona una nueva fotografía
  useEffect(() => {
    if (!fotografiaSeleccionada) return

    const urlTemporal = URL.createObjectURL(fotografiaSeleccionada)

    setVistaPrevia(urlTemporal)

    return () => {
      URL.revokeObjectURL(urlTemporal)
    }
  }, [fotografiaSeleccionada])

  // Cargar información de la mascota y las razas
  useEffect(() => {
    const cargarInformacion = async () => {
      if (!mascotaInicial?.id_masc) {
        setError('No se encontró la información de la mascota que deseas editar.')
        setCargando(false)
        return
      }

      try {
        setCargando(true)
        setError('')

        const [respuestaMascota, respuestaRazas] = await Promise.all([
          api.get(`/rescatistas/mis-mascotas/${mascotaInicial.id_masc}`),
          api.get('/razas')
        ])

        const detalle = Array.isArray(respuestaMascota.data)
          ? respuestaMascota.data[0]
          : respuestaMascota.data.mascota || respuestaMascota.data

        const listaRazas = Array.isArray(respuestaRazas.data)
          ? respuestaRazas.data
          : respuestaRazas.data.datos || []

        if (!detalle) {
          throw new Error('No se encontró la mascota.')
        }

        setRazas(listaRazas)

        const razaSeleccionada = listaRazas.find(
          raza => Number(raza.id_raza) === Number(detalle.id_raza)
        )

        const especieInicial =
          detalle.id_tipo ||
          razaSeleccionada?.id_tipo ||
          (detalle.especie_masc === 'Perro'
            ? 1
            : detalle.especie_masc === 'Gato'
              ? 2
              : '')

        setTipoEspecie(String(especieInicial || ''))

        const fotografia = obtenerUrlFotografia(detalle.masc_fotografia)

        setFotografiaActual(fotografia)
        setVistaPrevia(fotografia)
        setFotografiaSeleccionada(null)

        setFormulario({
          masc_nombre: detalle.masc_nombre || '',
          masc_genero: detalle.masc_genero || '',
          masc_valor_edad: detalle.masc_valor_edad ?? '',
          masc_unidad_edad: detalle.masc_unidad_edad || '',
          masc_estado_salud: detalle.masc_estado_salud || 'Sano',
          masc_tamano: detalle.masc_tamano || '',
          masc_esterilizado: detalle.masc_esterilizado || 'Sin esterilizar',
          masc_estado_adop: detalle.masc_estado_adop || 'Disponible',
          masc_fecha_adopcion: detalle.masc_fecha_adopcion
            ? String(detalle.masc_fecha_adopcion).slice(0, 10)
            : '',
          masc_descripcion: detalle.masc_descripcion || '',
          id_raza: detalle.id_raza ? String(detalle.id_raza) : '',
          masc_raza_otra: detalle.masc_raza_otra || '',
          masc_fotografia: detalle.masc_fotografia || ''
        })
      } catch (error) {
        console.error('Error al cargar la mascota:', error)
        setError(
          error.response?.data?.mensaje ||
          error.message ||
          'No fue posible cargar la información de la mascota.'
        )
      } finally {
        setCargando(false)
      }
    }

    cargarInformacion()
  }, [mascotaInicial])

  // Manejar cambios en los campos
  const manejarCambio = e => {
    const { name, value } = e.target

    setFormulario(actual => ({
      ...actual,
      [name]: value
    }))
  }

  // Seleccionar una fotografía desde el computador
  const manejarCambioFotografia = e => {
    const archivo = e.target.files?.[0]

    if (!archivo) return

    const tiposPermitidos = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ]

    if (!tiposPermitidos.includes(archivo.type)) {
      setError('Selecciona una imagen JPG, JPEG, PNG o WEBP.')
      e.target.value = ''
      return
    }

    if (archivo.size > 5 * 1024 * 1024) {
      setError('La fotografía no puede superar los 5 MB.')
      e.target.value = ''
      return
    }

    setError('')
    setFotografiaSeleccionada(archivo)
  }

  const razasFiltradas = razas.filter(
    raza => Number(raza.id_tipo) === Number(tipoEspecie)
  )

  // Guardar cambios
  const guardarCambios = async e => {
    e.preventDefault()
    setMensaje('')
    setError('')

    if (!formulario.masc_nombre.trim()) {
      setError('Debes ingresar el nombre de la mascota.')
      return
    }

    if (
      !formulario.masc_genero ||
      !formulario.masc_tamano ||
      !formulario.masc_esterilizado ||
      !formulario.id_raza
    ) {
      setError('Completa los campos obligatorios antes de continuar.')
      return
    }

    if (
      formulario.masc_valor_edad !== '' &&
      (
        !Number.isInteger(Number(formulario.masc_valor_edad)) ||
        Number(formulario.masc_valor_edad) < 0
      )
    ) {
      setError('Ingresa una edad válida.')
      return
    }

    // Crear FormData para enviar los campos y la fotografía
    const datos = new FormData()

    datos.append('masc_nombre', formulario.masc_nombre.trim())
    datos.append('masc_genero', formulario.masc_genero)

    datos.append(
      'masc_valor_edad',
      formulario.masc_valor_edad === ''
        ? ''
        : String(Number(formulario.masc_valor_edad))
    )

    datos.append('masc_unidad_edad', formulario.masc_unidad_edad)
    datos.append('masc_estado_salud', formulario.masc_estado_salud)
    datos.append('masc_tamano', formulario.masc_tamano)
    datos.append('masc_esterilizado', formulario.masc_esterilizado)
    datos.append('masc_estado_adop', formulario.masc_estado_adop)

    datos.append(
      'masc_fecha_adopcion',
      formulario.masc_fecha_adopcion || ''
    )

    datos.append('masc_descripcion', formulario.masc_descripcion)
    datos.append('id_raza', String(Number(formulario.id_raza)))

    datos.append(
      'masc_raza_otra',
      formulario.masc_raza_otra.trim()
    )

    // Solo enviar una fotografía si se seleccionó una nueva
    if (fotografiaSeleccionada) {
      datos.append('masc_fotografia', fotografiaSeleccionada)
    }

    try {
      setGuardando(true)

      await api.put(
        `/rescatistas/mis-mascotas/${mascotaInicial.id_masc}`,
        datos
      )

      setMensaje('La información de la mascota se actualizó correctamente.')

      setTimeout(() => {
        navigate('/rescatista/mis-mascotas')
      }, 1200)
    } catch (error) {
      console.error('Error al actualizar mascota:', error)

      setError(
        error.response?.data?.mensaje ||
        'No fue posible guardar los cambios. Verifica la información e inténtalo nuevamente.'
      )
    } finally {
      setGuardando(false)
    }
  }

  if (cargando) {
    return (
      <section className="seccion-crear-mascota">
        <p className="sin-mascotas">
          Cargando información de la mascota...
        </p>
      </section>
    )
  }

  if (!mascotaInicial?.id_masc) {
    return (
      <section className="seccion-crear-mascota">
        <div className="presentacion-mascotas">
          <h2>Editar mascota</h2>
          <p>{error}</p>
        </div>

        <button
          type="button"
          className="boton-volver"
          onClick={() => navigate('/rescatista/mis-mascotas')}
        >
          Volver a mis mascotas
        </button>
      </section>
    )
  }

  return (
    <section className="seccion-crear-mascota">
      <div className="presentacion-mascotas">
        <h2>Editar información de la mascota</h2>
        <p>Actualiza los datos de tu mascota publicada.</p>
      </div>

      {error && <p className="mensaje-error">{error}</p>}
      {mensaje && <p className="mensaje-registro-mascota">{mensaje}</p>}

      <form
        className="formulario-mascota"
        onSubmit={guardarCambios}
        noValidate
      >
        <div className="campos-mascota">

          <div className="campo-mascota">
            <label>Nombre de la mascota *</label>
            <input
              type="text"
              name="masc_nombre"
              value={formulario.masc_nombre}
              onChange={manejarCambio}
              maxLength="100"
              required
            />
          </div>

          <div className="campo-mascota">
            <label>Especie *</label>
            <select
              value={tipoEspecie}
              onChange={e => {
                setTipoEspecie(e.target.value)
                setFormulario(actual => ({ ...actual, id_raza: '' }))
              }}
              required
            >
              <option value="">Selecciona una especie</option>
              <option value="1">Perro</option>
              <option value="2">Gato</option>
            </select>
          </div>

          <div className="campo-mascota">
            <label>Raza *</label>
            <select
              name="id_raza"
              value={formulario.id_raza}
              onChange={manejarCambio}
              required
            >
              <option value="">Selecciona una raza</option>

              {razasFiltradas.map(raza => (
                <option key={raza.id_raza} value={raza.id_raza}>
                  {raza.raza_nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="campo-mascota">
            <label>Otra raza (si aplica)</label>
            <input
              type="text"
              name="masc_raza_otra"
              value={formulario.masc_raza_otra}
              onChange={manejarCambio}
              maxLength="100"
              placeholder="Especifica la raza"
            />
          </div>

          <div className="campo-mascota">
            <label>Género *</label>
            <select
              name="masc_genero"
              value={formulario.masc_genero}
              onChange={manejarCambio}
              required
            >
              <option value="">Selecciona el género</option>
              <option value="Macho">Macho</option>
              <option value="Hembra">Hembra</option>
            </select>
          </div>

          <div className="campo-mascota">
            <label>Edad</label>
            <input
              type="number"
              name="masc_valor_edad"
              value={formulario.masc_valor_edad}
              onChange={manejarCambio}
              min="0"
            />
          </div>

          <div className="campo-mascota">
            <label>Unidad de edad</label>
            <select
              name="masc_unidad_edad"
              value={formulario.masc_unidad_edad}
              onChange={manejarCambio}
            >
              <option value="">Selecciona una unidad</option>
              <option value="Día">Días</option>
              <option value="Mes">Meses</option>
              <option value="Año">Años</option>
            </select>
          </div>

          <div className="campo-mascota">
            <label>Estado de salud *</label>
            <select
              name="masc_estado_salud"
              value={formulario.masc_estado_salud}
              onChange={manejarCambio}
              required
            >
              {[...new Set([...estadosSalud, formulario.masc_estado_salud])]
                .filter(Boolean)
                .map(estado => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
            </select>
          </div>

          <div className="campo-mascota">
            <label>Tamaño *</label>
            <select
              name="masc_tamano"
              value={formulario.masc_tamano}
              onChange={manejarCambio}
              required
            >
              <option value="">Selecciona el tamaño</option>
              <option value="Pequeño">Pequeño</option>
              <option value="Mediano">Mediano</option>
              <option value="Grande">Grande</option>
            </select>
          </div>

          <div className="campo-mascota">
            <label>¿Está esterilizado? *</label>
            <select
              name="masc_esterilizado"
              value={formulario.masc_esterilizado}
              onChange={manejarCambio}
              required
            >
              <option value="Esterilizado">Esterilizado</option>
              <option value="Sin esterilizar">Sin esterilizar</option>
            </select>
          </div>

          <div className="campo-mascota">
            <label>Estado de adopción *</label>
            <select
              name="masc_estado_adop"
              value={formulario.masc_estado_adop}
              onChange={manejarCambio}
              required
            >
              {[...new Set([...estadosAdopcion, formulario.masc_estado_adop])]
                .filter(Boolean)
                .map(estado => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
            </select>
          </div>

          <div className="campo-mascota">
            <label>Fecha de adopción</label>
            <input
              type="date"
              name="masc_fecha_adopcion"
              value={formulario.masc_fecha_adopcion}
              onChange={manejarCambio}
            />
          </div>

          <div className="campo-mascota campo-completo">
            <label>Fotografía de la mascota</label>

            {vistaPrevia && (
              <div className="vista-previa-fotografia">
                <img
                  src={vistaPrevia}
                  alt="Vista previa de la fotografía de la mascota"
                />
              </div>
            )}

            <input
              type="file"
              name="masc_fotografia"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              onChange={manejarCambioFotografia}
            />

            <small>
              Selecciona una imagen JPG, PNG o WEBP. Tamaño máximo: 5 MB.
              Si no eliges otra, se conservará la fotografía actual.
            </small>
          </div>

          <div className="campo-mascota campo-completo">
            <label>Descripción</label>
            <textarea
              name="masc_descripcion"
              value={formulario.masc_descripcion}
              onChange={manejarCambio}
              maxLength="600"
              rows="4"
              placeholder="Escribe información adicional sobre la mascota"
            />
          </div>

        </div>

        <div className="acciones-formulario-mascota">
          <button
            type="submit"
            className="boton-mascota"
            disabled={guardando}
          >
            {guardando ? 'Guardando cambios...' : 'Guardar cambios'}
          </button>

          <button
            type="button"
            className="boton-volver"
            onClick={() => navigate('/rescatista/mis-mascotas')}
            disabled={guardando}
          >
            Cancelar
          </button>
        </div>
      </form>
    </section>
  )
}

export default EditarMascotaRescatista
