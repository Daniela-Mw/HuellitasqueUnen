
const Raza = require('../models/raza.model');
const db = require('../config/database');

// Validar que la especie exista
const especieExiste = async (id_tipo) => {
    const [resultado] = await db.query(
        'SELECT id_tipo FROM especie_mascota WHERE id_tipo = ?',
        [id_tipo]
    );

    return resultado.length > 0;
};

// Obtener todas las razas
const obtenerRazas = async (req, res) => {
    try {
        const razas = await Raza.obtenerRazas();

        res.json({
            mensaje: 'Razas consultadas correctamente',
            datos: razas
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar las razas',
            error: error.message
        });
    }
};

// Obtener raza por ID
const obtenerRazaPorId = async (req, res) => {
    try {
        const raza = await Raza.obtenerRazaPorId(req.params.id);

        if (!raza) {
            return res.status(404).json({
                mensaje: 'Raza no encontrada'
            });
        }

        res.json({
            mensaje: 'Raza consultada correctamente',
            datos: raza
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar la raza',
            error: error.message
        });
    }
};

// Crear raza
const crearRaza = async (req, res) => {
    try {
        const { raza_nombre, id_tipo } = req.body;

        if (!raza_nombre || typeof raza_nombre !== 'string' || !raza_nombre.trim()) {
            return res.status(400).json({
                mensaje: 'El nombre de la raza es obligatorio'
            });
        }

        if (raza_nombre.trim().length > 50) {
            return res.status(400).json({
                mensaje: 'El nombre no puede superar los 50 caracteres'
            });
        }

        if (!Number.isInteger(Number(id_tipo)) || Number(id_tipo) <= 0) {
            return res.status(400).json({
                mensaje: 'Debes enviar un id_tipo válido'
            });
        }

        if (!(await especieExiste(id_tipo))) {
            return res.status(404).json({
                mensaje: 'La especie indicada no existe'
            });
        }

        const id = await Raza.crearRaza({
            raza_nombre: raza_nombre.trim(),
            id_tipo: Number(id_tipo)
        });

        res.status(201).json({
            mensaje: 'Raza creada correctamente',
            id_raza: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear la raza',
            error: error.message
        });
    }
};

// Actualizar raza
const actualizarRaza = async (req, res) => {
    try {
        const { raza_nombre, id_tipo } = req.body;

        if (!raza_nombre || typeof raza_nombre !== 'string' || !raza_nombre.trim()) {
            return res.status(400).json({
                mensaje: 'El nombre de la raza es obligatorio'
            });
        }

        if (raza_nombre.trim().length > 50) {
            return res.status(400).json({
                mensaje: 'El nombre no puede superar los 50 caracteres'
            });
        }

        if (!Number.isInteger(Number(id_tipo)) || Number(id_tipo) <= 0) {
            return res.status(400).json({
                mensaje: 'Debes enviar un id_tipo válido'
            });
        }

        if (!(await especieExiste(id_tipo))) {
            return res.status(404).json({
                mensaje: 'La especie indicada no existe'
            });
        }

        const actualizado = await Raza.actualizarRaza(
            req.params.id,
            {
                raza_nombre: raza_nombre.trim(),
                id_tipo: Number(id_tipo)
            }
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Raza no encontrada o sin cambios'
            });
        }

        res.json({
            mensaje: 'Raza actualizada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la raza',
            error: error.message
        });
    }
};

// Eliminar raza
const eliminarRaza = async (req, res) => {
    try {
        const eliminado = await Raza.eliminarRaza(req.params.id);

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Raza no encontrada'
            });
        }

        res.json({
            mensaje: 'Raza eliminada correctamente'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar esta raza porque está relacionada con una mascota'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar la raza',
            error: error.message
        });
    }
};

module.exports = {
    obtenerRazas,
    obtenerRazaPorId,
    crearRaza,
    actualizarRaza,
    eliminarRaza
};
