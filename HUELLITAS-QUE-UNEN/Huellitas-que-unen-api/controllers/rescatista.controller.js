
const Rescatista = require('../models/rescatista.model');
const db = require('../config/database');

// Validar que la persona exista
const personaExiste = async (id_pers) => {
    const [resultado] = await db.query(
        'SELECT id_pers FROM persona WHERE id_pers = ?',
        [id_pers]
    );

    return resultado.length > 0;
};

// Obtener todos los rescatistas
const obtenerRescatistas = async (req, res) => {
    try {
        const rescatistas = await Rescatista.obtenerRescatistas();

        res.json({
            mensaje: 'Rescatistas consultados correctamente',
            datos: rescatistas
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los rescatistas',
            error: error.message
        });
    }
};

// Obtener rescatista por ID
const obtenerRescatistaPorId = async (req, res) => {
    try {
        const rescatista = await Rescatista.obtenerRescatistaPorId(req.params.id);

        if (!rescatista) {
            return res.status(404).json({
                mensaje: 'Rescatista no encontrado'
            });
        }

        res.json({
            mensaje: 'Rescatista consultado correctamente',
            datos: rescatista
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar el rescatista',
            error: error.message
        });
    }
};

// Crear rescatista
const crearRescatista = async (req, res) => {
    try {
        const {
            id_pers,
            resc_zona,
            resc_disponibilidad,
            resc_especialidad
        } = req.body;

        if (!Number.isInteger(Number(id_pers)) || Number(id_pers) <= 0) {
            return res.status(400).json({
                mensaje: 'Debes proporcionar un id_pers válido'
            });
        }

        if (!(await personaExiste(id_pers))) {
            return res.status(404).json({
                mensaje: 'La persona indicada no existe'
            });
        }

        if (
            resc_disponibilidad !== undefined &&
            !['Disponible', 'No disponible'].includes(resc_disponibilidad)
        ) {
            return res.status(400).json({
                mensaje: 'La disponibilidad debe ser Disponible o No disponible'
            });
        }

        if (
            resc_zona !== undefined &&
            resc_zona !== null &&
            (typeof resc_zona !== 'string' || resc_zona.length > 100)
        ) {
            return res.status(400).json({
                mensaje: 'La zona debe ser un texto de máximo 100 caracteres'
            });
        }

        if (
            resc_especialidad !== undefined &&
            resc_especialidad !== null &&
            (typeof resc_especialidad !== 'string' || resc_especialidad.length > 100)
        ) {
            return res.status(400).json({
                mensaje: 'La especialidad debe ser un texto de máximo 100 caracteres'
            });
        }

        const id = await Rescatista.crearRescatista({
            id_pers: Number(id_pers),
            resc_zona,
            resc_disponibilidad,
            resc_especialidad
        });

        res.status(201).json({
            mensaje: 'Rescatista registrado correctamente',
            id_resc: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar el rescatista',
            error: error.message
        });
    }
};

// Actualizar rescatista
const actualizarRescatista = async (req, res) => {
    try {
        const {
            id_pers,
            resc_zona,
            resc_disponibilidad,
            resc_especialidad
        } = req.body;

        if (!Number.isInteger(Number(id_pers)) || Number(id_pers) <= 0) {
            return res.status(400).json({
                mensaje: 'Debes proporcionar un id_pers válido'
            });
        }

        if (!(await personaExiste(id_pers))) {
            return res.status(404).json({
                mensaje: 'La persona indicada no existe'
            });
        }

        if (!['Disponible', 'No disponible'].includes(resc_disponibilidad)) {
            return res.status(400).json({
                mensaje: 'La disponibilidad debe ser Disponible o No disponible'
            });
        }

        if (
            resc_zona !== undefined &&
            resc_zona !== null &&
            (typeof resc_zona !== 'string' || resc_zona.length > 100)
        ) {
            return res.status(400).json({
                mensaje: 'La zona debe ser un texto de máximo 100 caracteres'
            });
        }

        if (
            resc_especialidad !== undefined &&
            resc_especialidad !== null &&
            (typeof resc_especialidad !== 'string' || resc_especialidad.length > 100)
        ) {
            return res.status(400).json({
                mensaje: 'La especialidad debe ser un texto de máximo 100 caracteres'
            });
        }

        const actualizado = await Rescatista.actualizarRescatista(
            req.params.id,
            {
                id_pers: Number(id_pers),
                resc_zona,
                resc_disponibilidad,
                resc_especialidad
            }
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Rescatista no encontrado o sin cambios'
            });
        }

        res.json({
            mensaje: 'Rescatista actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el rescatista',
            error: error.message
        });
    }
};

// Eliminar rescatista
const eliminarRescatista = async (req, res) => {
    try {
        const eliminado = await Rescatista.eliminarRescatista(req.params.id);

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Rescatista no encontrado'
            });
        }

        res.json({
            mensaje: 'Rescatista eliminado correctamente'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar el rescatista porque tiene registros relacionados'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar el rescatista',
            error: error.message
        });
    }
};

module.exports = {
    obtenerRescatistas,
    obtenerRescatistaPorId,
    crearRescatista,
    actualizarRescatista,
    eliminarRescatista
};
