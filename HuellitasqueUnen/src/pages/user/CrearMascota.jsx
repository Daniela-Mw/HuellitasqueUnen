
import { useState } from 'react'

function CrearMascota() {
  const [formulario, setFormulario] = useState({
    nombre: '',
    especie: '',
    raza: '',
    edad: '',
    sexo: '',
    ubicacion: '',
    imagen: '',
    descripcion: ''
  })

  const [mensaje, setMensaje] = useState('')

  const manejarCambio = (e) => {
    const { name, value } = e.target

    setFormulario({
      ...formulario,
      [name]: value
    })

    setMensaje('')
  }

  const registrarMascota = (e) => {
    e.preventDefault()

    setMensaje(
      `¡${formulario.nombre} se ha registrado correctamente como demostración!`
    )

    setFormulario({
      nombre: '',
      especie: '',
      raza: '',
      edad: '',
      sexo: '',
      ubicacion: '',
      imagen: '',
      descripcion: ''
    })
  }

  return (
    <section className="seccion-crear-mascota">
      <div className="presentacion-mascotas">
        <h2>🐾 Registrar una mascota</h2>
        <p>
          Comparte la información de un animalito que necesita
          encontrar una familia llena de amor.
        </p>
      </div>

      <form
        className="formulario-mascota"
        onSubmit={registrarMascota}
      >
        <h3>Información de la mascota</h3>

        <div className="campos-mascota">
          <div className="campo-mascota">
            <label>Nombre de la mascota</label>
            <input
              type="text"
              name="nombre"
              value={formulario.nombre}
              onChange={manejarCambio}
              placeholder="Ej. Max"
              required
            />
          </div>

          <div className="campo-mascota">
            <label>Especie</label>
            <select
              name="especie"
              value={formulario.especie}
              onChange={manejarCambio}
              required
            >
              <option value="">Selecciona una especie</option>
              <option value="Perro">Perro</option>
              <option value="Gato">Gato</option>
              <option value="Otro">Otro</option>
            </select>
          </div>

          <div className="campo-mascota">
            <label>Raza</label>
            <input
              type="text"
              name="raza"
              value={formulario.raza}
              onChange={manejarCambio}
              placeholder="Ej. Criollo"
              required
            />
          </div>

          <div className="campo-mascota">
            <label>Edad</label>
            <input
              type="text"
              name="edad"
              value={formulario.edad}
              onChange={manejarCambio}
              placeholder="Ej. 2 años"
              required
            />
          </div>

          <div className="campo-mascota">
            <label>Sexo</label>
            <select
              name="sexo"
              value={formulario.sexo}
              onChange={manejarCambio}
              required
            >
              <option value="">Selecciona el sexo</option>
              <option value="Macho">Macho</option>
              <option value="Hembra">Hembra</option>
              <option value="No determinado">No determinado</option>
            </select>
          </div>

          <div className="campo-mascota">
            <label>Ubicación</label>
            <input
              type="text"
              name="ubicacion"
              value={formulario.ubicacion}
              onChange={manejarCambio}
              placeholder="Ej. Bogotá"
              required
            />
          </div>

          <div className="campo-mascota campo-completo">
            <label>Enlace de fotografía</label>
            <input
              type="url"
              name="imagen"
              value={formulario.imagen}
              onChange={manejarCambio}
              placeholder="https://ejemplo.com/foto.jpg"
            />
          </div>

          {formulario.imagen && (
            <div className="campo-completo vista-previa-mascota">
              <p>Vista previa de la fotografía:</p>
              <img
                src={formulario.imagen}
                alt="Vista previa de la mascota"
              />
            </div>
          )}

          <div className="campo-mascota campo-completo">
            <label>Descripción de la mascota</label>
            <textarea
              name="descripcion"
              value={formulario.descripcion}
              onChange={manejarCambio}
              placeholder="Cuéntanos cómo es su personalidad, qué cuidados necesita y otros detalles importantes..."
              rows="5"
              required
            />
          </div>
        </div>

        <button type="submit" className="boton-mascota">
          Registrar mascota
        </button>

        {mensaje && (
          <p className="mensaje-registro-mascota">
            {mensaje}
          </p>
        )}
      </form>
    </section>
  )
}

export default CrearMascota
