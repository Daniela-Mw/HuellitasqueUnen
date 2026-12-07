
const Esterilizacion = require('../models/esterilizacion.model');
const db = require('../config/database');

// Validar los datos
const validarDatos = (datos) => {
    return (
        typeof datos.ester_titulo === 'string' &&
        datos.ester_titulo.trim().length > 0 &&
        datos.ester_titulo.trim().length <= 100 &&
        typeof datos.ester_descripcion === 'string' &&
        datos.ester_descripcion.trim().length > 0 &&
        datos.ester_descripcion.trim().length <= 500 &&
        (
            datos.id_tipo === undefined ||
            datos.id_tipo === null ||
            (
                Number.isInteger(Number(datos.id_tipo)) &&
                Number(datos.id_tipo) > 0
            )
        )
    );
};

// Obtener todas
const obtenerEsterilizaciones = async (req, res) => {
    try {
        const datos = await Esterilizacion.obtenerEsterilizaciones();

        res.json({
            mensaje: 'Información de esterilización consultada correctamente',
            datos
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar la información',
            error: error.message
        });
    }
};

// Obtener por ID
const obtenerEsterilizacionPorId = async (req, res) => {
    try {
        const datos = await Esterilizacion.obtenerEsterilizacionPorId(
            req.params.id
        );

        if (!datos) {
            return res.status(404).json({
                mensaje: 'Información de esterilización no encontrada'
            });
        }

        res.json({
            mensaje: 'Información consultada correctamente',
            datos
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar la información',
            error: error.message
        });
    }
};

// Crear
const crearEsterilizacion = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarDatos(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica el título, la descripción y el ID de especie'
            });
        }

        if (datos.id_tipo !== undefined && datos.id_tipo !== null) {
            const [especies] = await db.query(
                'SELECT id_tipo FROM especie_mascota WHERE id_tipo = ?',
                [datos.id_tipo]
            );

            if (especies.length === 0) {
                return res.status(404).json({
                    mensaje: 'La especie indicada no existe'
                });
            }
        }

        const id = await Esterilizacion.crearEsterilizacion({
            ester_titulo: datos.ester_titulo.trim(),
            ester_descripcion: datos.ester_descripcion.trim(),
            id_tipo: datos.id_tipo || null
        });

        res.status(201).json({
            mensaje: 'Información de esterilización creada correctamente',
            id_ester: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear la información',
            error: error.message
        });
    }
};

// Actualizar
const actualizarEsterilizacion = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarDatos(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica el título, la descripción y el ID de especie'
            });
        }

        if (datos.id_tipo !== undefined && datos.id_tipo !== null) {
            const [especies] = await db.query(
                'SELECT id_tipo FROM especie_mascota WHERE id_tipo = ?',
                [datos.id_tipo]
            );

            if (especies.length === 0) {
                return res.status(404).json({
                    mensaje: 'La especie indicada no existe'
                });
            }
        }

        const actualizado = await Esterilizacion.actualizarEsterilizacion(
            req.params.id,
            {
                ester_titulo: datos.ester_titulo.trim(),
                ester_descripcion: datos.ester_descripcion.trim(),
                id_tipo: datos.id_tipo || null
            }
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Registro no encontrado o sin cambios'
            });
        }

        res.json({
            mensaje: 'Información de esterilización actualizada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la información',
            error: error.message
        });
    }
};

// Eliminar
const eliminarEsterilizacion = async (req, res) => {
    try {
        const eliminado = await Esterilizacion.eliminarEsterilizacion(
            req.params.id
        );

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Registro no encontrado'
            });
        }

        res.json({
            mensaje: 'Información de esterilización eliminada correctamente'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar porque existen registros relacionados'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar la información',
            error: error.message
        });
    }
};

module.exports = {
    obtenerEsterilizaciones,
    obtenerEsterilizacionPorId,
    crearEsterilizacion,
    actualizarEsterilizacion,
    eliminarEsterilizacion
};
