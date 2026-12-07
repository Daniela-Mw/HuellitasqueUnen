
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'

function CrearMascotaRescatista() {
  const navigate = useNavigate()

  const [razas, setRazas] = useState([])
  const [tipoEspecie, setTipoEspecie] = useState('')
  const [cargandoRazas, setCargandoRazas] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  const [fotografia, setFotografia] = useState(null)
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
    masc_raza_otra: ''
  })

  // Cargar las razas desde la base de datos
  useEffect(() => {
    const cargarRazas = async () => {
      try {
        const respuesta = await api.get('/razas')

        const listaRazas = Array.isArray(respuesta.data)
          ? respuesta.data
          : respuesta.data.datos || []

        setRazas(listaRazas)
      } catch (error) {
        console.error('Error al consultar las razas:', error)
        setError('No fue posible cargar las razas. Intenta nuevamente.')
      } finally {
        setCargandoRazas(false)
      }
    }

    cargarRazas()
  }, [])

  // Crear vista previa de la fotografía
  useEffect(() => {
    if (!fotografia) {
      setVistaPrevia('')
      return
    }

    const urlTemporal = URL.createObjectURL(fotografia)

    setVistaPrevia(urlTemporal)

    return () => {
      URL.revokeObjectURL(urlTemporal)
    }
  }, [fotografia])

  // Manejar cambios en los campos
  const manejarCambio = e => {
    const { name, value } = e.target

    setFormulario(actual => ({
      ...actual,
      [name]: value
    }))

    setError('')
    setMensaje('')
  }

  // Manejar selección de fotografía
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
    setFotografia(archivo)
  }

  // Filtrar razas según la especie seleccionada
  const razasFiltradas = razas.filter(
    raza => Number(raza.id_tipo) === Number(tipoEspecie)
  )

  // Registrar mascota
  const registrarMascota = async e => {
    e.preventDefault()

    setError('')
    setMensaje('')

    if (!formulario.masc_nombre.trim()) {
      setError('Debes ingresar el nombre de la mascota.')
      return
    }

    if (
      !tipoEspecie ||
      !formulario.id_raza ||
      !formulario.masc_genero ||
      !formulario.masc_tamano ||
      !formulario.masc_esterilizado
    ) {
      setError('Completa todos los campos obligatorios.')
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

    const datos = new FormData()

    datos.append('masc_nombre', formulario.masc_nombre.trim())
    datos.append('masc_genero', formulario.masc_genero)
    datos.append('masc_unidad_edad', formulario.masc_unidad_edad)
    datos.append('masc_estado_salud', formulario.masc_estado_salud)
    datos.append('masc_tamano', formulario.masc_tamano)
    datos.append('masc_esterilizado', formulario.masc_esterilizado)
    datos.append('masc_estado_adop', formulario.masc_estado_adop)
    datos.append('masc_descripcion', formulario.masc_descripcion)
    datos.append('id_raza', String(Number(formulario.id_raza)))
    datos.append('masc_raza_otra', formulario.masc_raza_otra.trim())

    if (formulario.masc_valor_edad !== '') {
      datos.append(
        'masc_valor_edad',
        String(Number(formulario.masc_valor_edad))
      )
    }

    if (formulario.masc_fecha_adopcion) {
      datos.append('masc_fecha_adopcion', formulario.masc_fecha_adopcion)
    }

    if (fotografia) {
      datos.append('masc_fotografia', fotografia)
    }

    try {
      setGuardando(true)

      await api.post('/rescatistas/mis-mascotas', datos)

      setMensaje('¡La mascota se registró correctamente!')

      setTimeout(() => {
        navigate('/rescatista/mis-mascotas')
      }, 1200)

    } catch (error) {
      console.error('Error al registrar mascota:', error)

      setError(
        error.response?.data?.mensaje ||
        'No fue posible registrar la mascota. Verifica la información e inténtalo nuevamente.'
      )
    } finally {
      setGuardando(false)
    }
  }

  return (
    <section className="seccion-crear-mascota">
      <div className="presentacion-mascotas">
        <h2>Registrar una mascota</h2>
        <p>
          Comparte la información de una mascota que necesita
          encontrar una familia responsable.
        </p>
      </div>

      {error && <p className="mensaje-error">{error}</p>}
      {mensaje && <p className="mensaje-registro-mascota">{mensaje}</p>}

      <form
        className="formulario-mascota"
        onSubmit={registrarMascota}
        noValidate
      >
        <h3>Información de la mascota</h3>

        <div className="campos-mascota">

          <div className="campo-mascota">
            <label>Nombre de la mascota *</label>
            <input
              type="text"
              name="masc_nombre"
              value={formulario.masc_nombre}
              onChange={manejarCambio}
              maxLength="100"
              placeholder="Ej. Max"
              required
            />
          </div>

          <div className="campo-mascota">
            <label>Especie *</label>
            <select
              value={tipoEspecie}
              onChange={e => {
                setTipoEspecie(e.target.value)

                setFormulario(actual => ({
                  ...actual,
                  id_raza: '',
                  masc_raza_otra: ''
                }))

                setError('')
              }}
              required
              disabled={cargandoRazas}
            >
              <option value="">
                {cargandoRazas
                  ? 'Cargando especies...'
                  : 'Selecciona una especie'}
              </option>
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
              disabled={!tipoEspecie || cargandoRazas}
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
              placeholder="Ej. 2"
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
              <option value="Sano">Sano</option>
              <option value="Enfermo">Enfermo</option>
              <option value="En tratamiento">En tratamiento</option>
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
              <option value="Disponible">Disponible</option>
              <option value="En proceso">En proceso</option>
              <option value="Adoptado">Adoptado</option>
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
                  alt="Vista previa de la mascota"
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
              Formatos permitidos: JPG, JPEG, PNG y WEBP.
              Tamaño máximo: 5 MB.
            </small>
          </div>

          <div className="campo-mascota campo-completo">
            <label>Descripción de la mascota</label>
            <textarea
              name="masc_descripcion"
              value={formulario.masc_descripcion}
              onChange={manejarCambio}
              maxLength="600"
              rows="5"
              placeholder="Cuéntanos sobre su personalidad, cuidados y características..."
            />
          </div>

        </div>

        <div className="acciones-formulario-mascota">
          <button
            type="submit"
            className="boton-mascota"
            disabled={guardando || cargandoRazas}
          >
            {guardando ? 'Registrando mascota...' : 'Registrar mascota'}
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

export default CrearMascotaRescatista
