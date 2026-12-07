
import { useEffect, useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'

import api from '../../services/api'

import '../../components/layout.css'

const COLORES = {
  morado: '#9682c7',
  moradoOscuro: '#7863ad',
  rosa: '#d99cbd',
  menta: '#83cbb4',
  amarillo: '#e8bd72',
  rojo: '#cf8295',
  lila: '#c6b7e8'
}

const coloresGrafica = [
  COLORES.morado,
  COLORES.menta,
  COLORES.rosa,
  COLORES.amarillo
]

function TarjetaEstadistica({ titulo, valor, descripcion, color }) {
  return (
    <div className="reporte-card">
      <div
        className="reporte-card-indicador"
        style={{ backgroundColor: color }}
      />

      <div className="reporte-card-contenido">
        <span>{titulo}</span>
        <strong>{valor ?? 0}</strong>
        <small>{descripcion}</small>
      </div>
    </div>
  )
}

function GraficaContenedor({ titulo, descripcion, children }) {
  return (
    <section className="reporte-grafica-card">
      <div className="reporte-grafica-header">
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>

      {children}
    </section>
  )
}

function ReportesEstadisticas() {
  const [generales, setGenerales] = useState(null)
  const [mascotas, setMascotas] = useState(null)
  const [solicitudes, setSolicitudes] = useState(null)
  const [usuarios, setUsuarios] = useState([])

  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const cargarReportes = async () => {
    try {
      setCargando(true)
      setError('')

      const [
        respuestaGeneral,
        respuestaMascotas,
        respuestaSolicitudes,
        respuestaUsuarios
      ] = await Promise.all([
        api.get('/dashboard/estadisticas'),
        api.get('/dashboard/estadisticas/mascotas'),
        api.get('/dashboard/estadisticas/solicitudes'),
        api.get('/dashboard/estadisticas/usuarios')
      ])

      setGenerales(respuestaGeneral.data.datos)
      setMascotas(respuestaMascotas.data.datos)
      setSolicitudes(respuestaSolicitudes.data.datos)
      setUsuarios(respuestaUsuarios.data.datos)

    } catch (error) {
      console.error('Error al cargar los reportes:', error)

      setError(
        error.response?.data?.mensaje ||
        'No fue posible cargar las estadísticas. Verifica tu conexión.'
      )

    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarReportes()
  }, [])

  if (cargando) {
    return (
      <div className="reportes-pagina">
        <div className="reportes-cargando">
          <div className="reportes-spinner" />
          <p>Cargando reportes y estadísticas...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="reportes-pagina">
        <div className="reportes-error">
          <h2>No se pudieron cargar los reportes</h2>
          <p>{error}</p>

          <button onClick={cargarReportes}>
            Volver a intentar
          </button>
        </div>
      </div>
    )
  }

  const datosMascotas = [
    { nombre: 'Disponibles', cantidad: Number(mascotas?.disponibles || 0) },
    { nombre: 'En proceso', cantidad: Number(mascotas?.en_proceso || 0) },
    { nombre: 'Adoptadas', cantidad: Number(mascotas?.adoptadas || 0) },
    { nombre: 'No disponibles', cantidad: Number(mascotas?.no_disponibles || 0) }
  ]

  const datosEspecies = [
    { nombre: 'Perros', cantidad: Number(mascotas?.total_perros || 0) },
    { nombre: 'Gatos', cantidad: Number(mascotas?.total_gatos || 0) }
  ]

  const datosSolicitudes = [
    { nombre: 'Pendientes', cantidad: Number(solicitudes?.pendientes || 0) },
    { nombre: 'Aprobadas', cantidad: Number(solicitudes?.aprobadas || 0) },
    { nombre: 'Rechazadas', cantidad: Number(solicitudes?.rechazadas || 0) }
  ]

  const datosUsuarios = usuarios.map((usuario) => ({
    rol: usuario.rol_nombre,
    activos: Number(usuario.activos || 0),
    inactivos: Number(usuario.inactivos || 0),
    suspendidos: Number(usuario.suspendidos || 0)
  }))

  return (
    <div className="reportes-pagina">

      {/* ENCABEZADO */}
      <header className="reportes-encabezado">
        <div>
          <span className="reportes-etiqueta">PANEL ADMINISTRATIVO</span>
          <h1>Reportes y estadísticas</h1>
          <p>
            Consulta y analiza la información general de Huellitas que Unen.
          </p>
        </div>

        <button
          className="reportes-actualizar"
          onClick={cargarReportes}
        >
          ↻ Actualizar datos
        </button>
      </header>

      {/* ESTADÍSTICAS GENERALES */}
      <section className="reportes-seccion">
        <div className="reportes-titulo-seccion">
          <h2>Resumen general</h2>
          <p>Información registrada actualmente en la plataforma</p>
        </div>

        <div className="reportes-tarjetas">
          <TarjetaEstadistica
            titulo="Usuarios registrados"
            valor={generales?.total_usuarios}
            descripcion="Cuentas registradas"
            color={COLORES.morado}
          />

          <TarjetaEstadistica
            titulo="Publicaciones"
            valor={generales?.total_publicaciones}
            descripcion="Publicaciones registradas"
            color={COLORES.rosa}
          />

          <TarjetaEstadistica
            titulo="Solicitudes"
            valor={generales?.total_solicitudes}
            descripcion="Solicitudes de adopción"
            color={COLORES.amarillo}
          />

          <TarjetaEstadistica
            titulo="Donaciones"
            valor={generales?.total_donaciones}
            descripcion="Registros de donaciones"
            color={COLORES.menta}
          />
        </div>
      </section>

      {/* MASCOTAS */}
      <section className="reportes-seccion">
        <div className="reportes-titulo-seccion">
          <h2>Estadísticas de mascotas</h2>
          <p>
            Estado de adopción y distribución por especie
          </p>
        </div>

        <div className="reportes-tarjetas reporte-tarjetas-secundarias">
          <TarjetaEstadistica
            titulo="Total de mascotas"
            valor={mascotas?.total_mascotas}
            descripcion="Mascotas registradas"
            color={COLORES.morado}
          />

          <TarjetaEstadistica
            titulo="Perros"
            valor={mascotas?.total_perros}
            descripcion="Perros registrados"
            color={COLORES.menta}
          />

          <TarjetaEstadistica
            titulo="Gatos"
            valor={mascotas?.total_gatos}
            descripcion="Gatos registrados"
            color={COLORES.rosa}
          />
        </div>

        <div className="reportes-graficas-grid">

          <GraficaContenedor
            titulo="Mascotas por estado"
            descripcion="Cantidad de mascotas según su estado de adopción"
          >
            <ResponsiveContainer width="100%" height={290}>
              <BarChart data={datosMascotas}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="nombre" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="cantidad"
                  name="Mascotas"
                  fill={COLORES.morado}
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </GraficaContenedor>

          <GraficaContenedor
            titulo="Distribución por especie"
            descripcion="Proporción de perros y gatos registrados"
          >
            <ResponsiveContainer width="100%" height={290}>
              <PieChart>
                <Pie
                  data={datosEspecies}
                  dataKey="cantidad"
                  nameKey="nombre"
                  cx="50%"
                  cy="45%"
                  outerRadius={95}
                  label
                >
                  {datosEspecies.map((entrada, indice) => (
                    <Cell
                      key={entrada.nombre}
                      fill={coloresGrafica[indice]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </GraficaContenedor>

        </div>
      </section>

      {/* SOLICITUDES */}
      <section className="reportes-seccion">
        <div className="reportes-titulo-seccion">
          <h2>Solicitudes de adopción</h2>
          <p>Seguimiento de las solicitudes registradas</p>
        </div>

        <div className="reportes-tarjetas reporte-tarjetas-secundarias">
          <TarjetaEstadistica
            titulo="Total"
            valor={solicitudes?.total_solicitudes}
            descripcion="Solicitudes recibidas"
            color={COLORES.morado}
          />

          <TarjetaEstadistica
            titulo="Pendientes"
            valor={solicitudes?.pendientes}
            descripcion="En espera de revisión"
            color={COLORES.amarillo}
          />

          <TarjetaEstadistica
            titulo="Aprobadas"
            valor={solicitudes?.aprobadas}
            descripcion="Solicitudes aprobadas"
            color={COLORES.menta}
          />

          <TarjetaEstadistica
            titulo="Rechazadas"
            valor={solicitudes?.rechazadas}
            descripcion="Solicitudes rechazadas"
            color={COLORES.rojo}
          />
        </div>

        <GraficaContenedor
          titulo="Estado de las solicitudes"
          descripcion="Comparación de solicitudes según su resultado"
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={datosSolicitudes}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="nombre" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="cantidad"
                name="Solicitudes"
                radius={[8, 8, 0, 0]}
              >
                {datosSolicitudes.map((entrada, indice) => (
                  <Cell
                    key={entrada.nombre}
                    fill={coloresGrafica[indice]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GraficaContenedor>
      </section>

      {/* USUARIOS */}
      <section className="reportes-seccion">
        <div className="reportes-titulo-seccion">
          <h2>Estadísticas de usuarios</h2>
          <p>Distribución de cuentas según los roles del sistema</p>
        </div>

        <div className="reportes-tarjetas">
          <TarjetaEstadistica
            titulo="Activos"
            valor={usuarios.reduce(
              (total, usuario) => total + Number(usuario.activos || 0), 0
            )}
            descripcion="Cuentas activas"
            color={COLORES.menta}
          />

          <TarjetaEstadistica
            titulo="Inactivos"
            valor={usuarios.reduce(
              (total, usuario) => total + Number(usuario.inactivos || 0), 0
            )}
            descripcion="Cuentas inactivas"
            color={COLORES.amarillo}
          />

          <TarjetaEstadistica
            titulo="Suspendidos"
            valor={usuarios.reduce(
              (total, usuario) => total + Number(usuario.suspendidos || 0), 0
            )}
            descripcion="Cuentas suspendidas"
            color={COLORES.rojo}
          />
        </div>

        <GraficaContenedor
          titulo="Usuarios por rol y estado"
          descripcion="Cantidad de cuentas activas, inactivas y suspendidas"
        >
          <ResponsiveContainer width="100%" height={330}>
            <BarChart data={datosUsuarios}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="rol" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />

              <Bar
                dataKey="activos"
                name="Activos"
                stackId="usuarios"
                fill={COLORES.morado}
              />

              <Bar
                dataKey="inactivos"
                name="Inactivos"
                stackId="usuarios"
                fill={COLORES.amarillo}
              />

              <Bar
                dataKey="suspendidos"
                name="Suspendidos"
                stackId="usuarios"
                fill={COLORES.rojo}
              />
            </BarChart>
          </ResponsiveContainer>
        </GraficaContenedor>
      </section>

    </div>
  )
}

export default ReportesEstadisticas
