
const Especie = require('../models/especie.model');

// Obtener todas las especies
const obtenerEspecies = async (req, res) => {
    try {
        const especies = await Especie.obtenerEspecies();

        res.json({
            mensaje: 'Especies consultadas correctamente',
            datos: especies
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar las especies',
            error: error.message
        });
    }
};

// Obtener especie por ID
const obtenerEspeciePorId = async (req, res) => {
    try {
        const especie = await Especie.obtenerEspeciePorId(req.params.id);

        if (!especie) {
            return res.status(404).json({
                mensaje: 'Especie no encontrada'
            });
        }

        res.json({
            mensaje: 'Especie consultada correctamente',
            datos: especie
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar la especie',
            error: error.message
        });
    }
};

// Crear especie
const crearEspecie = async (req, res) => {
    try {
        const { especie_masc } = req.body;

        if (!['Perro', 'Gato'].includes(especie_masc)) {
            return res.status(400).json({
                mensaje: 'La especie debe ser Perro o Gato'
            });
        }

        const id = await Especie.crearEspecie({ especie_masc });

        res.status(201).json({
            mensaje: 'Especie creada correctamente',
            id_tipo: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear la especie',
            error: error.message
        });
    }
};

// Actualizar especie
const actualizarEspecie = async (req, res) => {
    try {
        const { especie_masc } = req.body;

        if (!['Perro', 'Gato'].includes(especie_masc)) {
            return res.status(400).json({
                mensaje: 'La especie debe ser Perro o Gato'
            });
        }

        const actualizado = await Especie.actualizarEspecie(
            req.params.id,
            { especie_masc }
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Especie no encontrada o sin cambios'
            });
        }

        res.json({
            mensaje: 'Especie actualizada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la especie',
            error: error.message
        });
    }
};

// Eliminar especie
const eliminarEspecie = async (req, res) => {
    try {
        const eliminado = await Especie.eliminarEspecie(req.params.id);

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Especie no encontrada'
            });
        }

        res.json({
            mensaje: 'Especie eliminada correctamente'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar esta especie porque está relacionada con una raza'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar la especie',
            error: error.message
        });
    }
};

module.exports = {
    obtenerEspecies,
    obtenerEspeciePorId,
    crearEspecie,
    actualizarEspecie,
    eliminarEspecie
};
