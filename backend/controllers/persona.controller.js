
const Persona = require('../models/persona.model');

// Obtener todas las personas
const listarPersonas = (req, res) => {
    Persona.obtenerPersonas((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar las personas',
                error: error.message
            });
        }

        res.json(resultados);
    });
};

// Obtener una persona por su ID
const buscarPersona = (req, res) => {
    const id = req.params.id;

    Persona.obtenerPersonaPorId(id, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al buscar la persona',
                error: error.message
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró la persona'
            });
        }

        res.json(resultados[0]);
    });
};

// Registrar una persona nueva
const crearPersona = (req, res) => {
    const persona = req.body;

    Persona.registrarPersona(persona, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    mensaje: 'El documento o correo ya está registrado'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al registrar la persona'
            });
        }

        res.status(201).json({
            mensaje: 'Persona registrada correctamente',
            id: resultado.insertId
        });
    });
};

// Actualizar los datos de una persona
const actualizarPersona = (req, res) => {
    const id = req.params.id;
    const persona = req.body;

    Persona.actualizarPersona(id, persona, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    mensaje: 'El documento o correo ya está registrado'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al actualizar la persona'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró la persona'
            });
        }

        res.json({
            mensaje: 'Persona actualizada correctamente'
        });
    });
};


// Eliminar una persona por su ID
const eliminarPersona = (req, res) => {
    const id = req.params.id;

    Persona.eliminarPersona(id, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_ROW_IS_REFERENCED_2') {
                return res.status(409).json({
                    mensaje: 'No se puede eliminar esta persona porque tiene registros relacionados'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al eliminar la persona'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró la persona'
            });
        }

        res.json({
            mensaje: 'Persona eliminada correctamente'
        });
    });
};


module.exports = {
    listarPersonas,
    buscarPersona,
    crearPersona,
    actualizarPersona,
    eliminarPersona
};