
import { useEffect, useMemo, useState } from 'react'
import api from '../../services/api'

function GestionDonaciones() {
  const [donaciones, setDonaciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [filtroTipo, setFiltroTipo] = useState('Todos')
  const [donacionSeleccionada, setDonacionSeleccionada] = useState(null)

  // Obtener token de autenticación
  const obtenerToken = () => {
    return (
      localStorage.getItem('token') ||
      sessionStorage.getItem('token')
    )
  }

  // Evitar repetir aportes económicos cuando existen varios productos
  const agregarUnico = (lista, elemento, clave) => {
    if (!lista.some((item) => item[clave] === elemento[clave])) {
      lista.push(elemento)
    }
  }

  // Agrupar las filas por donación
  const agruparDonaciones = (filas) => {
    const agrupadas = new Map()

    filas.forEach((fila) => {
      const id = fila.id_don

      if (!id) return

      if (!agrupadas.has(id)) {
        agrupadas.set(id, {
          id_don: id,
          don_fecha: fila.don_fecha,

          // Preferir el nombre del adoptante y usar el usuario
          // como alternativa para evitar duplicar información.
          donante_nombre:
            fila.adoptante_nombre ||
            fila.usuario_nombre ||
            'Donante no identificado',

          donante_correo:
            fila.adoptante_correo ||
            fila.usuario_correo ||
            'No registrado',

          rescatista_nombre:
            fila.rescatista_nombre || 'No especificado',

          mascota_nombre:
            fila.mascota_nombre ||
            fila.masc_nombre ||
            null,

          mascota_fotografia:
            fila.mascota_fotografia ||
            fila.masc_fotografia ||
            null,

          aportesEconomicos: [],
          productos: []
        })
      }

      const donacion = agrupadas.get(id)

      // Registrar aporte económico, si existe
      if (
        fila.transf_monto !== null &&
        fila.transf_monto !== undefined
      ) {
        const aporteEconomico = {
          id_aporte_eco: fila.id_aporte_eco,
          id_transf: fila.id_transf,
          monto: fila.transf_monto,
          medio: fila.apt_eco_medio || 'No especificado',
          fecha: fila.transf_fecha || null
        }

        const claveEconomica =
          aporteEconomico.id_aporte_eco ||
          aporteEconomico.id_transf ||
          `${aporteEconomico.monto}-${aporteEconomico.medio}`

        agregarUnico(
          donacion.aportesEconomicos,
          { ...aporteEconomico, clave: claveEconomica },
          'clave'
        )
      }

      // Registrar producto, si existe
      const nombreProducto =
        fila.prod_nombre ||
        fila.producto_nombre

      if (nombreProducto) {
        const producto = {
          id_prod: fila.id_prod,
          nombre: nombreProducto,
          descripcion:
            fila.prod_descripcion ||
            fila.producto_descripcion ||
            'Sin descripción',
          tipo:
            fila.prod_tipo ||
            'No especificado',
          unidad:
            fila.prod_unidad_medida ||
            'No especificada',
          esInsumoMedico: fila.prod_es_insumo_medico
        }

        const claveProducto =
          producto.id_prod || producto.nombre

        agregarUnico(
          donacion.productos,
          { ...producto, clave: claveProducto },
          'clave'
        )
      }
    })

    return Array.from(agrupadas.values())
  }

  // Consultar donaciones
  const cargarDonaciones = async () => {
    try {
      setCargando(true)
      setError('')

      const token = obtenerToken()

      if (!token) {
        throw new Error('No se encontró el token de administrador.')
      }

      const respuesta = await api.get('/donaciones', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const datos = Array.isArray(respuesta.data)
        ? respuesta.data
        : respuesta.data.datos || []

      setDonaciones(agruparDonaciones(datos))

    } catch (err) {
      console.error('Error al consultar donaciones:', err)

      setError(
        err.response?.data?.mensaje ||
        err.message ||
        'No fue posible cargar las donaciones.'
      )
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarDonaciones()
  }, [])

  // Formatear fechas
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

  // Formatear valores monetarios
  const formatearMoneda = (valor) => {
    if (valor === null || valor === undefined) return 'No aplica'

    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(Number(valor) || 0)
  }

  // Determinar el tipo de donación
  const obtenerTipo = (donacion) => {
    const tieneDinero = donacion.aportesEconomicos.length > 0
    const tieneEspecies = donacion.productos.length > 0

    if (tieneDinero && tieneEspecies) return 'Mixta'
    if (tieneDinero) return 'Económica'
    if (tieneEspecies) return 'En especie'

    return 'Sin aportes asociados'
  }

  // Calcular el valor económico de una donación
  const obtenerTotalEconomico = (donacion) => {
    return donacion.aportesEconomicos.reduce(
      (total, aporte) => total + Number(aporte.monto || 0),
      0
    )
  }

  // Filtrar donaciones
  const donacionesFiltradas = useMemo(() => {
    const texto = busqueda.toLowerCase().trim()

    return donaciones.filter((donacion) => {
      const coincideBusqueda =
        String(donacion.id_don).includes(texto) ||
        donacion.donante_nombre.toLowerCase().includes(texto) ||
        donacion.donante_correo.toLowerCase().includes(texto) ||
        (donacion.rescatista_nombre || '').toLowerCase().includes(texto) ||
        (donacion.mascota_nombre || '').toLowerCase().includes(texto) ||
        donacion.productos.some((producto) =>
          producto.nombre.toLowerCase().includes(texto)
        )

      const coincideTipo =
        filtroTipo === 'Todos' ||
        obtenerTipo(donacion) === filtroTipo

      return coincideBusqueda && coincideTipo
    })
  }, [donaciones, busqueda, filtroTipo])

  // Estadísticas
  const totalDonaciones = donaciones.length

  const donacionesEconomicas = donaciones.filter(
    (donacion) => donacion.aportesEconomicos.length > 0
  ).length

  const donacionesEspecie = donaciones.filter(
    (donacion) => donacion.productos.length > 0
  ).length

  const totalRecaudado = donaciones.reduce(
    (total, donacion) => total + obtenerTotalEconomico(donacion),
    0
  )

  return (
    <div className="gestion-solicitudes gestion-donaciones">
      <div className="gestion-encabezado">
        <div>
          <span className="gestion-etiqueta">ADMINISTRACIÓN</span>
          <h1>Gestión de donaciones</h1>
          <p>
            Consulta las donaciones recibidas y los aportes
            destinados a apoyar a los rescatistas y sus mascotas.
          </p>
        </div>

        <button
          type="button"
          className="gestion-btn-actualizar"
          onClick={cargarDonaciones}
          disabled={cargando}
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

      <div className="gestion-estadisticas">

        <div className="gestion-tarjeta">
          <div className="gestion-tarjeta-icono morado">
            <i className="bi bi-gift"></i>
          </div>
          <div>
            <span>Total de donaciones</span>
            <strong>{cargando ? '...' : totalDonaciones}</strong>
          </div>
        </div>

        <div className="gestion-tarjeta">
          <div className="gestion-tarjeta-icono verde">
            <i className="bi bi-cash-coin"></i>
          </div>
          <div>
            <span>Donaciones económicas</span>
            <strong>{cargando ? '...' : donacionesEconomicas}</strong>
          </div>
        </div>

        <div className="gestion-tarjeta">
          <div className="gestion-tarjeta-icono rosa">
            <i className="bi bi-box-seam"></i>
          </div>
          <div>
            <span>Donaciones en especie</span>
            <strong>{cargando ? '...' : donacionesEspecie}</strong>
          </div>
        </div>

        <div className="gestion-tarjeta">
          <div className="gestion-tarjeta-icono amarillo">
            <i className="bi bi-wallet2"></i>
          </div>
          <div>
            <span>Total recaudado</span>
            <strong className="donacion-total-recaudado">
              {cargando ? '...' : formatearMoneda(totalRecaudado)}
            </strong>
          </div>
        </div>

      </div>

      <div className="gestion-contenedor">

        <div className="gestion-contenedor-encabezado">
          <div>
            <h2>Donaciones registradas</h2>
            <p>
              Listado general de los aportes registrados en la plataforma.
            </p>
          </div>
        </div>

        <div className="gestion-filtros">

          <div className="gestion-busqueda">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Buscar por donante, producto o beneficiario..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <select
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
            className="gestion-filtro-select"
          >
            <option value="Todos">Todos los tipos</option>
            <option value="Económica">Económicas</option>
            <option value="En especie">En especie</option>
            <option value="Mixta">Mixtas</option>
          </select>

        </div>

        {cargando ? (
          <div className="gestion-cargando">
            <div className="spinner-border" role="status"></div>
            <p>Cargando donaciones...</p>
          </div>
        ) : donacionesFiltradas.length === 0 ? (
          <div className="gestion-vacio">
            <i className="bi bi-inbox"></i>
            <h3>No se encontraron donaciones</h3>
            <p>
              No hay donaciones que coincidan con los filtros seleccionados.
            </p>
          </div>
        ) : (
          <div className="gestion-tabla-contenedor">
            <table className="gestion-tabla">
              <thead>
                <tr>
                  <th>N.º</th>
                  <th>Donante</th>
                  <th>Fecha</th>
                  <th>Tipo de aporte</th>
                  <th>Valor económico</th>
                  <th>Beneficiario</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {donacionesFiltradas.map((donacion) => (
                  <tr key={donacion.id_don}>
                    <td>#{donacion.id_don}</td>

                    <td>
                      <div className="donacion-donante">
                        <strong>{donacion.donante_nombre}</strong>
                        <span>{donacion.donante_correo}</span>
                      </div>
                    </td>

                    <td>{formatearFecha(donacion.don_fecha)}</td>

                    <td>
                      <span
                        className={`donacion-tipo donacion-tipo-${obtenerTipo(donacion)
                          .toLowerCase()
                          .replaceAll(' ', '-')}`}
                      >
                        {obtenerTipo(donacion)}
                      </span>
                    </td>

                    <td>
                      <strong>
                        {donacion.aportesEconomicos.length > 0
                          ? formatearMoneda(obtenerTotalEconomico(donacion))
                          : 'No aplica'}
                      </strong>
                    </td>

                    <td>
                      <div className="donacion-beneficiario">
                        <strong>
                          {donacion.rescatista_nombre}
                        </strong>
                        <span>
                          {donacion.mascota_nombre
                            ? `Mascota: ${donacion.mascota_nombre}`
                            : 'Sin mascota asociada'}
                        </span>
                      </div>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="gestion-btn-ver"
                        onClick={() => setDonacionSeleccionada(donacion)}
                      >
                        <i className="bi bi-eye"></i>
                        Ver detalles
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="gestion-pie-tabla">
          Mostrando {donacionesFiltradas.length} de {totalDonaciones} donaciones
        </div>

      </div>

      {/* Ventana de detalles */}
      {donacionSeleccionada && (
        <div
          className="gestion-modal-fondo"
          onClick={() => setDonacionSeleccionada(null)}
        >
          <div
            className="gestion-modal donacion-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gestion-modal-encabezado">
              <div>
                <span className="gestion-etiqueta">DETALLES</span>
                <h2>Donación #{donacionSeleccionada.id_don}</h2>
              </div>

              <button
                type="button"
                onClick={() => setDonacionSeleccionada(null)}
                className="gestion-modal-cerrar"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="donacion-detalle-resumen">
              <span>Tipo de donación</span>
              <strong>{obtenerTipo(donacionSeleccionada)}</strong>
              <span>Fecha de registro</span>
              <strong>
                {formatearFecha(donacionSeleccionada.don_fecha)}
              </strong>
            </div>

            <div className="solicitud-detalle-seccion">
              <h3>Información del donante</h3>

              <p>
                <strong>Nombre:</strong>{' '}
                {donacionSeleccionada.donante_nombre}
              </p>

              <p>
                <strong>Correo:</strong>{' '}
                {donacionSeleccionada.donante_correo}
              </p>
            </div>

            <div className="solicitud-detalle-seccion">
              <h3>Información del beneficiario</h3>

              <p>
                <strong>Rescatista:</strong>{' '}
                {donacionSeleccionada.rescatista_nombre}
              </p>

              <p>
                <strong>Mascota:</strong>{' '}
                {donacionSeleccionada.mascota_nombre || 'No asociada'}
              </p>
            </div>

            {donacionSeleccionada.aportesEconomicos.length > 0 && (
              <div className="solicitud-detalle-seccion">
                <h3>Aportes económicos</h3>

                {donacionSeleccionada.aportesEconomicos.map((aporte, index) => (
                  <div
                    className="donacion-aporte-detalle"
                    key={aporte.clave || index}
                  >
                    <p>
                      <strong>Valor:</strong>{' '}
                      {formatearMoneda(aporte.monto)}
                    </p>

                    <p>
                      <strong>Medio de aporte:</strong>{' '}
                      {aporte.medio}
                    </p>

                    <p>
                      <strong>Fecha de transferencia:</strong>{' '}
                      {formatearFecha(aporte.fecha)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {donacionSeleccionada.productos.length > 0 && (
              <div className="solicitud-detalle-seccion">
                <h3>Aportes en especie</h3>

                <div className="donacion-lista-productos">
                  {donacionSeleccionada.productos.map((producto, index) => (
                    <div
                      className="donacion-producto-detalle"
                      key={producto.clave || index}
                    >
                      <strong>{producto.nombre}</strong>

                      <p>{producto.descripcion}</p>

                      <span>
                        Tipo: {producto.tipo}
                      </span>

                      {producto.unidad && (
                        <span>
                          Unidad de medida: {producto.unidad}
                        </span>
                      )}

                      {producto.esInsumoMedico !== null &&
                        producto.esInsumoMedico !== undefined && (
                          <span>
                            Insumo médico:{' '}
                            {Number(producto.esInsumoMedico) === 1
                              ? 'Sí'
                              : 'No'}
                          </span>
                        )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="gestion-modal-acciones">
              <button
                type="button"
                className="gestion-btn-cancelar"
                onClick={() => setDonacionSeleccionada(null)}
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

export default GestionDonaciones
