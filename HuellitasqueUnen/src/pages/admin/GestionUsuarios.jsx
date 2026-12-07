
import { useEffect, useMemo, useState } from 'react'

const formularioInicial = {
  pers_primer_nombre: '',
  pers_segundo_nombre: '',
  pers_primer_apellido: '',
  pers_segundo_apellido: '',
  pers_tipo_documento: 'CC',
  pers_documento: '',
  pers_correo: '',
  pers_telefono: '',
  pers_direccion: '',
  pers_ciudad: '',
  id_rol: '4',
  usr_estado_cuenta: 'Activa',
  usr_contrasena: ''
}

const nombresRoles = {
  1: 'Administrador',
  2: 'Empleado',
  3: 'Rescatista',
  4: 'Adoptante'
}

function GestionUsuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [filtroRol, setFiltroRol] = useState('Todos')
  const [filtroEstado, setFiltroEstado] = useState('Todos')
  const [actualizandoId, setActualizandoId] = useState(null)

  // Estados del formulario de edición
  const [usuarioEditando, setUsuarioEditando] = useState(null)
  const [formulario, setFormulario] = useState(formularioInicial)
  const [cargandoEdicion, setCargandoEdicion] = useState(false)
  const [guardando, setGuardando] = useState(false)
  const [errorFormulario, setErrorFormulario] = useState('')

  const obtenerToken = () => {
    return (
      localStorage.getItem('token') ||
      sessionStorage.getItem('token')
    )
  }

  // Obtener usuarios del backend
  useEffect(() => {
    const obtenerUsuarios = async () => {
      try {
        const token = obtenerToken()

        if (!token) {
          throw new Error('No se encontró el token de administrador.')
        }

        const respuesta = await fetch(
          'http://localhost:3000/api/usuarios',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const resultado = await respuesta.json()

        if (!respuesta.ok) {
          throw new Error(
            resultado.mensaje || 'No se pudieron obtener los usuarios.'
          )
        }

        setUsuarios(resultado.datos || resultado)

      } catch (error) {
        console.error('Error al obtener usuarios:', error)
        setError(error.message)
      } finally {
        setCargando(false)
      }
    }

    obtenerUsuarios()
  }, [])

  // Cambiar estado de un usuario
  const cambiarEstado = async (id, nuevoEstado) => {
    try {
      setActualizandoId(id)

      const token = obtenerToken()

      if (!token) {
        throw new Error('No se encontró el token de administrador.')
      }

      const respuesta = await fetch(
        `http://localhost:3000/api/usuarios/${id}/estado`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            usr_estado_cuenta: nuevoEstado
          })
        }
      )

      const resultado = await respuesta.json()

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || 'No se pudo actualizar el estado.'
        )
      }

      setUsuarios((anteriores) =>
        anteriores.map((usuario) =>
          usuario.id_usr === id
            ? { ...usuario, usr_estado_cuenta: nuevoEstado }
            : usuario
        )
      )

      alert('Estado de la cuenta actualizado correctamente.')

    } catch (error) {
      console.error('Error al cambiar el estado:', error)
      alert(error.message)
    } finally {
      setActualizandoId(null)
    }
  }

  // Abrir formulario y consultar datos completos del usuario
  const abrirEdicion = async (id) => {
    try {
      setCargandoEdicion(true)
      setErrorFormulario('')
      setUsuarioEditando(id)

      const token = obtenerToken()

      if (!token) {
        throw new Error('No se encontró el token de administrador.')
      }

      const respuesta = await fetch(
        `http://localhost:3000/api/usuarios/${id}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const resultado = await respuesta.json()

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || 'No se pudieron consultar los datos.'
        )
      }

      const usuario = resultado.datos || resultado

      setFormulario({
        pers_primer_nombre: usuario.pers_primer_nombre || '',
        pers_segundo_nombre: usuario.pers_segundo_nombre || '',
        pers_primer_apellido: usuario.pers_primer_apellido || '',
        pers_segundo_apellido: usuario.pers_segundo_apellido || '',
        pers_tipo_documento: usuario.pers_tipo_documento || 'CC',
        pers_documento: usuario.pers_documento || '',
        pers_correo: usuario.pers_correo || '',
        pers_telefono: usuario.pers_telefono || '',
        pers_direccion: usuario.pers_direccion || '',
        pers_ciudad: usuario.pers_ciudad || '',
        id_rol: String(usuario.id_rol),
        usr_estado_cuenta: usuario.usr_estado_cuenta || 'Activa',
        usr_contrasena: ''
      })

    } catch (error) {
      console.error('Error al consultar usuario:', error)
      setErrorFormulario(error.message)

    } finally {
      setCargandoEdicion(false)
    }
  }

  // Actualizar valores del formulario
  const manejarCambio = (e) => {
    const { name, value } = e.target

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }))
  }

  // Guardar cambios del usuario
  const guardarCambios = async (e) => {
    e.preventDefault()

    try {
      setGuardando(true)
      setErrorFormulario('')

      const token = obtenerToken()

      if (!token) {
        throw new Error('No se encontró el token de administrador.')
      }

      const respuesta = await fetch(
        `http://localhost:3000/api/usuarios/${usuarioEditando}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formulario)
        }
      )

      const resultado = await respuesta.json()

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || 'No se pudieron guardar los cambios.'
        )
      }

      // Actualizar la información visible en la tabla
      setUsuarios((anteriores) =>
        anteriores.map((usuario) =>
          usuario.id_usr === usuarioEditando
            ? {
                ...usuario,
                pers_primer_nombre: formulario.pers_primer_nombre,
                pers_segundo_nombre: formulario.pers_segundo_nombre,
                pers_primer_apellido: formulario.pers_primer_apellido,
                pers_segundo_apellido: formulario.pers_segundo_apellido,
                pers_correo: formulario.pers_correo,
                id_rol: Number(formulario.id_rol),
                rol_nombre: nombresRoles[formulario.id_rol],
                usr_estado_cuenta: formulario.usr_estado_cuenta
              }
            : usuario
        )
      )

      setUsuarioEditando(null)
      setFormulario(formularioInicial)

      alert('Usuario actualizado correctamente.')

    } catch (error) {
      console.error('Error al actualizar usuario:', error)
      setErrorFormulario(error.message)

    } finally {
      setGuardando(false)
    }
  }

  // Cerrar formulario
  const cerrarEdicion = () => {
    if (guardando) return

    setUsuarioEditando(null)
    setFormulario(formularioInicial)
    setErrorFormulario('')
  }

  // Filtrar usuarios por nombre, correo, rol y estado
  const usuariosFiltrados = useMemo(() => {
    return usuarios.filter((usuario) => {
      const nombreCompleto = [
        usuario.pers_primer_nombre,
        usuario.pers_segundo_nombre,
        usuario.pers_primer_apellido,
        usuario.pers_segundo_apellido
      ]
        .filter(Boolean)
        .join(' ')

      const coincideBusqueda =
        nombreCompleto.toLowerCase().includes(busqueda.toLowerCase()) ||
        (usuario.pers_correo || '')
          .toLowerCase()
          .includes(busqueda.toLowerCase())

      const coincideRol =
        filtroRol === 'Todos' || usuario.rol_nombre === filtroRol

      const coincideEstado =
        filtroEstado === 'Todos' ||
        usuario.usr_estado_cuenta === filtroEstado

      return coincideBusqueda && coincideRol && coincideEstado
    })
  }, [usuarios, busqueda, filtroRol, filtroEstado])

  // Estadísticas
  const totalActivos = usuarios.filter(
    (usuario) => usuario.usr_estado_cuenta === 'Activa'
  ).length

  const totalInactivos = usuarios.filter(
    (usuario) => usuario.usr_estado_cuenta === 'Inactiva'
  ).length

  const totalSuspendidos = usuarios.filter(
    (usuario) => usuario.usr_estado_cuenta === 'Suspendida'
  ).length

  // Obtener nombre completo
  const obtenerNombre = (usuario) => {
    return [
      usuario.pers_primer_nombre,
      usuario.pers_segundo_nombre,
      usuario.pers_primer_apellido,
      usuario.pers_segundo_apellido
    ]
      .filter(Boolean)
      .join(' ')
  }

  // Obtener iniciales
  const obtenerIniciales = (usuario) => {
    const nombre = usuario.pers_primer_nombre?.trim() || ''
    const apellido = usuario.pers_primer_apellido?.trim() || ''

    if (nombre && apellido) {
      return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase()
    }

    if (nombre) {
      return nombre.substring(0, 2).toUpperCase()
    }

    if (apellido) {
      return apellido.substring(0, 2).toUpperCase()
    }

    return 'US'
  }

  return (
    <div className="gestion-usuarios">

      <div className="gestion-encabezado">
        <div>
          <span className="gestion-etiqueta">ADMINISTRACIÓN</span>
          <h2>Gestión de usuarios</h2>
          <p>
            Consulta y administra las cuentas registradas en Huellitas que Unen.
          </p>
        </div>

        <div className="gestion-icono">
          <i className="bi bi-people-fill"></i>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="gestion-estadisticas">

        <div className="gestion-card">
          <div className="gestion-card-icono azul">
            <i className="bi bi-people"></i>
          </div>
          <div>
            <span>Total de usuarios</span>
            <h3>{cargando ? '...' : usuarios.length}</h3>
          </div>
        </div>

        <div className="gestion-card">
          <div className="gestion-card-icono verde">
            <i className="bi bi-person-check"></i>
          </div>
          <div>
            <span>Cuentas activas</span>
            <h3>{cargando ? '...' : totalActivos}</h3>
          </div>
        </div>

        <div className="gestion-card">
          <div className="gestion-card-icono naranja">
            <i className="bi bi-person-dash"></i>
          </div>
          <div>
            <span>Cuentas inactivas</span>
            <h3>{cargando ? '...' : totalInactivos}</h3>
          </div>
        </div>

        <div className="gestion-card">
          <div className="gestion-card-icono rojo">
            <i className="bi bi-person-x"></i>
          </div>
          <div>
            <span>Cuentas suspendidas</span>
            <h3>{cargando ? '...' : totalSuspendidos}</h3>
          </div>
        </div>

      </div>

      {/* Tabla de usuarios */}
      <div className="gestion-contenido">

        <div className="gestion-tabla-encabezado">
          <div>
            <h3>Usuarios registrados</h3>
            <p>Listado de cuentas de la plataforma</p>
          </div>

          <span className="gestion-total">
            {usuariosFiltrados.length} usuarios
          </span>
        </div>

        {/* Filtros */}
        <div className="gestion-filtros">

          <div className="gestion-buscador">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Buscar por nombre o correo..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <select
            value={filtroRol}
            onChange={(e) => setFiltroRol(e.target.value)}
          >
            <option value="Todos">Todos los roles</option>
            <option value="Administrador">Administrador</option>
            <option value="Empleado">Empleado</option>
            <option value="Rescatista">Rescatista</option>
            <option value="Adoptante">Adoptante</option>
          </select>

          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
          >
            <option value="Todos">Todos los estados</option>
            <option value="Activa">Activa</option>
            <option value="Inactiva">Inactiva</option>
            <option value="Suspendida">Suspendida</option>
          </select>

        </div>

        {/* Contenido */}
        {cargando ? (
          <div className="gestion-mensaje">
            <i className="bi bi-arrow-repeat"></i>
            <p>Cargando usuarios...</p>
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
                  <th>USUARIO</th>
                  <th>CORREO ELECTRÓNICO</th>
                  <th>ROL</th>
                  <th>ESTADO</th>
                  <th>ACCIONES</th>
                </tr>
              </thead>

              <tbody>
                {usuariosFiltrados.length > 0 ? (
                  usuariosFiltrados.map((usuario) => (
                    <tr key={usuario.id_usr}>
                      <td>
                        <div className="gestion-persona">
                          <div className="gestion-avatar">
                            {obtenerIniciales(usuario)}
                          </div>

                          <div>
                            <strong>{obtenerNombre(usuario)}</strong>
                            <small>ID: {usuario.id_usr}</small>
                          </div>
                        </div>
                      </td>


                      <td>{usuario.pers_correo}</td>

                     <span className="gestion-rol">
                     {usuario.rol_nombre}
                     </span>

                      <td>
                        <select
                          className={`gestion-selector-estado ${usuario.usr_estado_cuenta?.toLowerCase()}`}
                          value={usuario.usr_estado_cuenta}
                          disabled={actualizandoId === usuario.id_usr}
                          onChange={(e) =>
                            cambiarEstado(usuario.id_usr, e.target.value)
                          }
                        >
                          <option value="Activa">Activa</option>
                          <option value="Inactiva">Inactiva</option>
                          <option value="Suspendida">Suspendida</option>
                        </select>

                        {actualizandoId === usuario.id_usr && (
                          <small className="gestion-actualizando">
                            Actualizando...
                          </small>
                        )}
                      </td>

                      <td>
                        {Number(usuario.id_rol) === 1 ? (
                          <span title="La edición de cuentas administradoras está restringida">
                            Administrador
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="gestion-btn-editar"
                            onClick={() => abrirEdicion(usuario.id_usr)}
                          >
                            <i className="bi bi-pencil-square"></i>
                            Editar
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="gestion-sin-resultados">
                      <i className="bi bi-person-exclamation"></i>
                      <p>No se encontraron usuarios.</p>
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
        Información de usuarios de Huellitas que Unen.
      </div>

      {/* Ventana de edición */}
      {usuarioEditando !== null && (
        <div
          className="gestion-modal-fondo"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) cerrarEdicion()
          }}
        >
          <div className="gestion-modal">

            <div className="gestion-modal-encabezado">
              <div>
                <span className="gestion-etiqueta">ADMINISTRACIÓN</span>
                <h3>Editar usuario</h3>
                <p>Modifica la información de la cuenta seleccionada.</p>
              </div>

              <button
                type="button"
                className="gestion-modal-cerrar"
                onClick={cerrarEdicion}
                disabled={guardando}
                aria-label="Cerrar"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            {cargandoEdicion ? (
              <div className="gestion-mensaje">
                <i className="bi bi-arrow-repeat"></i>
                <p>Cargando información del usuario...</p>
              </div>
            ) : (
              <form onSubmit={guardarCambios}>

                <div className="gestion-formulario">

                  <h4>Información personal</h4>

                  <div className="gestion-campos-grid">

                    <label>
                      Primer nombre *
                      <input
                        type="text"
                        name="pers_primer_nombre"
                        value={formulario.pers_primer_nombre}
                        onChange={manejarCambio}
                        maxLength="100"
                        required
                      />
                    </label>

                    <label>
                      Segundo nombre
                      <input
                        type="text"
                        name="pers_segundo_nombre"
                        value={formulario.pers_segundo_nombre}
                        onChange={manejarCambio}
                        maxLength="100"
                      />
                    </label>

                    <label>
                      Primer apellido *
                      <input
                        type="text"
                        name="pers_primer_apellido"
                        value={formulario.pers_primer_apellido}
                        onChange={manejarCambio}
                        maxLength="100"
                        required
                      />
                    </label>

                    <label>
                      Segundo apellido
                      <input
                        type="text"
                        name="pers_segundo_apellido"
                        value={formulario.pers_segundo_apellido}
                        onChange={manejarCambio}
                        maxLength="100"
                      />
                    </label>

                    <label>
                      Tipo de documento *
                      <select
                        name="pers_tipo_documento"
                        value={formulario.pers_tipo_documento}
                        onChange={manejarCambio}
                        required
                      >
                        <option value="CC">Cédula de ciudadanía</option>
                        <option value="CE">Cédula de extranjería</option>
                        <option value="TI">Tarjeta de identidad</option>
                        <option value="PPT">Permiso por protección temporal</option>
                        <option value="PAS">Pasaporte</option>
                      </select>
                    </label>

                    <label>
                      Número de documento *
                      <input
                        type="text"
                        name="pers_documento"
                        value={formulario.pers_documento}
                        onChange={manejarCambio}
                        maxLength="20"
                        required
                      />
                    </label>

                    <label>
                      Correo electrónico *
                      <input
                        type="email"
                        name="pers_correo"
                        value={formulario.pers_correo}
                        onChange={manejarCambio}
                        maxLength="100"
                        required
                      />
                    </label>

                    <label>
                      Teléfono
                      <input
                        type="tel"
                        name="pers_telefono"
                        value={formulario.pers_telefono}
                        onChange={manejarCambio}
                        maxLength="15"
                      />
                    </label>

                    <label className="gestion-campo-completo">
                      Dirección
                      <input
                        type="text"
                        name="pers_direccion"
                        value={formulario.pers_direccion}
                        onChange={manejarCambio}
                        maxLength="150"
                      />
                    </label>

                    <label>
                      Ciudad
                      <select
                        name="pers_ciudad"
                        value={formulario.pers_ciudad}
                        onChange={manejarCambio}
                      >
                        <option value="">Seleccionar ciudad</option>
                        <option value="Bogotá">Bogotá</option>
                        <option value="Soacha">Soacha</option>
                      </select>
                    </label>

                  </div>

                  <h4>Información de la cuenta</h4>

                  <div className="gestion-campos-grid">

                    <label>
                      Rol *
                      <select
                        name="id_rol"
                        value={formulario.id_rol}
                        onChange={manejarCambio}
                        required
                      >
                        <option value="2">Empleado</option>
                        <option value="3">Rescatista</option>
                        <option value="4">Adoptante</option>
                      </select>
                    </label>

                    <label>
                      Estado de la cuenta *
                      <select
                        name="usr_estado_cuenta"
                        value={formulario.usr_estado_cuenta}
                        onChange={manejarCambio}
                        required
                      >
                        <option value="Activa">Activa</option>
                        <option value="Inactiva">Inactiva</option>
                        <option value="Suspendida">Suspendida</option>
                      </select>
                    </label>

                    <label className="gestion-campo-completo">
                      Nueva contraseña
                      <input
                        type="password"
                        name="usr_contrasena"
                        value={formulario.usr_contrasena}
                        onChange={manejarCambio}
                        minLength="8"
                        maxLength="72"
                        placeholder="Dejar vacío para conservar la actual"
                        autoComplete="new-password"
                      />
                      <small>
                        Solo escribe una contraseña si deseas cambiarla.
                        Debe tener entre 8 y 72 caracteres.
                      </small>
                    </label>

                  </div>

                  {errorFormulario && (
                    <div className="gestion-error-formulario">
                      <i className="bi bi-exclamation-circle"></i>
                      {errorFormulario}
                    </div>
                  )}

                </div>

                <div className="gestion-modal-acciones">
                  <button
                    type="button"
                    className="gestion-btn-cancelar"
                    onClick={cerrarEdicion}
                    disabled={guardando}
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    className="gestion-btn-guardar"
                    disabled={guardando}
                  >
                    {guardando ? (
                      <>
                        <i className="bi bi-arrow-repeat"></i>
                        Guardando...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-lg"></i>
                        Guardar cambios
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

            {errorFormulario && cargandoEdicion && (
              <div className="gestion-error-formulario">
                {errorFormulario}
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  )
}

export default GestionUsuarios
