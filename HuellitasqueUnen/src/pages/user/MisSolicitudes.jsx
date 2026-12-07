
function MisSolicitudes() {
  const solicitudes = [
    {
      id: 1,
      mascota: 'Max',
      especie: 'Perro',
      fecha: '01/12/2026',
      estado: 'Pendiente',
      imagen: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600'
    },
    {
      id: 2,
      mascota: 'Luna',
      especie: 'Gato',
      fecha: '28/11/2026',
      estado: 'Aprobada',
      imagen: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600'
    },
    {
      id: 3,
      mascota: 'Rocky',
      especie: 'Perro',
      fecha: '25/11/2026',
      estado: 'Rechazada',
      imagen: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600'
    }
  ]

  return (
    <section className="seccion-solicitudes">
      <div className="presentacion-mascotas">
        <h2>❤️ Mis solicitudes de adopción</h2>
        <p>
          Consulta el estado de tus solicitudes y sigue el proceso
          para darle un hogar a un nuevo compañero.
        </p>
      </div>

      <div className="galeria-solicitudes">
        {solicitudes.map((solicitud) => (
          <article className="solicitud-card" key={solicitud.id}>
            <img
              src={solicitud.imagen}
              alt={solicitud.mascota}
            />

            <div className="solicitud-informacion">
              <h3>{solicitud.mascota} 🐾</h3>

              <p>
                <strong>Especie:</strong> {solicitud.especie}
              </p>

              <p>
                <strong>Fecha de solicitud:</strong> {solicitud.fecha}
              </p>

              <div className="solicitud-estado">
                <strong>Estado:</strong>
                <span className={`estado-${solicitud.estado.toLowerCase()}`}>
                  {solicitud.estado}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MisSolicitudes
