
const Rescatista = require('../models/rescatista.model');

// Obtener todos los rescatistas
const obtenerRescatistas = async (req, res) => {
    try {
        const rescatistas = await Rescatista.obtenerRescatistas();

        return res.status(200).json(rescatistas);
    } catch (error) {
        console.error('Error al obtener rescatistas:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar los rescatistas'
        });
    }
};

// Obtener un rescatista por ID
const obtenerRescatistaPorId = async (req, res) => {
    try {
        const rescatista = await Rescatista.obtenerRescatistaPorId(
            req.params.id
        );

        if (!rescatista) {
            return res.status(404).json({
                mensaje: 'No se encontró el rescatista'
            });
        }

        return res.status(200).json(rescatista);
    } catch (error) {
        console.error('Error al obtener rescatista:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar el rescatista'
        });
    }
};

// Crear rescatista
const crearRescatista = async (req, res) => {
    try {
        const { id_pers, resc_disponibilidad } = req.body;

        if (!id_pers) {
            return res.status(400).json({
                mensaje: 'El ID de la persona es obligatorio'
            });
        }

        const idRescatista = await Rescatista.crearRescatista({
            ...req.body,
            resc_disponibilidad: resc_disponibilidad || 'Disponible'
        });

        return res.status(201).json({
            mensaje: 'Rescatista creado correctamente',
            id_resc: idRescatista
        });
    } catch (error) {
        console.error('Error al crear rescatista:', error);

        return res.status(500).json({
            mensaje: 'Error al crear el rescatista'
        });
    }
};

// Actualizar rescatista
const actualizarRescatista = async (req, res) => {
    try {
        const { id_pers, resc_disponibilidad } = req.body;

        if (!id_pers) {
            return res.status(400).json({
                mensaje: 'El ID de la persona es obligatorio'
            });
        }

        const filasActualizadas = await Rescatista.actualizarRescatista(
            req.params.id,
            {
                ...req.body,
                resc_disponibilidad: resc_disponibilidad || 'Disponible'
            }
        );

        if (filasActualizadas === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró el rescatista para actualizar'
            });
        }

        return res.status(200).json({
            mensaje: 'Rescatista actualizado correctamente'
        });
    } catch (error) {
        console.error('Error al actualizar rescatista:', error);

        return res.status(500).json({
            mensaje: 'Error al actualizar el rescatista'
        });
    }
};

// Eliminar rescatista
const eliminarRescatista = async (req, res) => {
    try {
        const filasEliminadas = await Rescatista.eliminarRescatista(
            req.params.id
        );

        if (filasEliminadas === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró el rescatista para eliminar'
            });
        }

        return res.status(200).json({
            mensaje: 'Rescatista eliminado correctamente'
        });
    } catch (error) {
        console.error('Error al eliminar rescatista:', error);

        return res.status(500).json({
            mensaje: 'No fue posible eliminar el rescatista'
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
