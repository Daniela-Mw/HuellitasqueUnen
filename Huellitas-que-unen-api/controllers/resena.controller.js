
const Resena = require('../models/resena.model');
const db = require('../config/database');

// Validar que existan los registros relacionados
const validarRelaciones = async (datos) => {
    const relaciones = [
        ['mascota', 'id_masc', datos.id_masc],
        ['rescatista', 'id_resc', datos.id_resc],
        ['adoptante', 'id_adopt', datos.id_adopt],
        ['usuario', 'id_usr', datos.id_autor_usr]
    ];

    for (const [tabla, campo, valor] of relaciones) {
        const [resultado] = await db.query(
            `SELECT ${campo} FROM ${tabla} WHERE ${campo} = ?`,
            [valor]
        );

        if (resultado.length === 0) {
            return `El registro relacionado en ${tabla} no existe`;
        }
    }

    return null;
};

// Obtener todas las reseñas
const listarResenas = async (req, res) => {
    try {
        const resenas = await Resena.obtenerResenas();

        res.json({
            mensaje: 'Reseñas obtenidas correctamente',
            datos: resenas
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener las reseñas',
            error: error.message
        });
    }
};

// Obtener reseña por ID
const obtenerResena = async (req, res) => {
    try {
        const resena = await Resena.obtenerResenaPorId(req.params.id);

        if (!resena) {
            return res.status(404).json({
                mensaje: 'Reseña no encontrada'
            });
        }

        res.json({
            mensaje: 'Reseña encontrada',
            datos: resena
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar la reseña',
            error: error.message
        });
    }
};

// Registrar reseña
const registrarResena = async (req, res) => {
    try {
        const {
            id_masc,
            id_resc,
            id_adopt,
            id_autor_usr,
            res_rol_evaluado,
            res_puntuacion,
            res_comentario
        } = req.body;

        if (
            !id_masc ||
            !id_resc ||
            !id_adopt ||
            !id_autor_usr ||
            !res_rol_evaluado ||
            res_puntuacion === undefined
        ) {
            return res.status(400).json({
                mensaje: 'Todos los campos obligatorios deben ser enviados'
            });
        }

        if (!['Rescatista', 'Adoptante'].includes(res_rol_evaluado)) {
            return res.status(400).json({
                mensaje: 'El rol evaluado debe ser Rescatista o Adoptante'
            });
        }

        if (
            !Number.isInteger(Number(res_puntuacion)) ||
            Number(res_puntuacion) < 1 ||
            Number(res_puntuacion) > 5
        ) {
            return res.status(400).json({
                mensaje: 'La puntuación debe ser un número entre 1 y 5'
            });
        }

        if (res_comentario != null &&
            (typeof res_comentario !== 'string' ||
            res_comentario.length > 600)) {
            return res.status(400).json({
                mensaje: 'El comentario no puede superar los 600 caracteres'
            });
        }

        const errorRelacion = await validarRelaciones(req.body);

        if (errorRelacion) {
            return res.status(404).json({
                mensaje: errorRelacion
            });
        }

        const id = await Resena.crearResena({
            id_masc,
            id_resc,
            id_adopt,
            id_autor_usr,
            res_rol_evaluado,
            res_puntuacion,
            res_comentario
        });

        res.status(201).json({
            mensaje: 'Reseña registrada correctamente',
            id_resena: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar la reseña',
            error: error.message
        });
    }
};

// Actualizar reseña
const modificarResena = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            id_masc,
            id_resc,
            id_adopt,
            id_autor_usr,
            res_rol_evaluado,
            res_puntuacion,
            res_comentario
        } = req.body;

        if (
            !id_masc ||
            !id_resc ||
            !id_adopt ||
            !id_autor_usr ||
            !res_rol_evaluado ||
            res_puntuacion === undefined
        ) {
            return res.status(400).json({
                mensaje: 'Todos los campos obligatorios deben ser enviados'
            });
        }

        if (!['Rescatista', 'Adoptante'].includes(res_rol_evaluado)) {
            return res.status(400).json({
                mensaje: 'El rol evaluado debe ser Rescatista o Adoptante'
            });
        }

        if (
            !Number.isInteger(Number(res_puntuacion)) ||
            Number(res_puntuacion) < 1 ||
            Number(res_puntuacion) > 5
        ) {
            return res.status(400).json({
                mensaje: 'La puntuación debe ser un número entre 1 y 5'
            });
        }

        if (res_comentario != null &&
            (typeof res_comentario !== 'string' ||
            res_comentario.length > 600)) {
            return res.status(400).json({
                mensaje: 'El comentario no puede superar los 600 caracteres'
            });
        }

        const resena = await Resena.obtenerResenaPorId(id);

        if (!resena) {
            return res.status(404).json({
                mensaje: 'Reseña no encontrada'
            });
        }

        const errorRelacion = await validarRelaciones(req.body);

        if (errorRelacion) {
            return res.status(404).json({
                mensaje: errorRelacion
            });
        }

        await Resena.actualizarResena(id, {
            id_masc,
            id_resc,
            id_adopt,
            id_autor_usr,
            res_rol_evaluado,
            res_puntuacion,
            res_comentario
        });

        res.json({
            mensaje: 'Reseña actualizada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la reseña',
            error: error.message
        });
    }
};

// Eliminar reseña
const borrarResena = async (req, res) => {
    try {
        const { id } = req.params;

        const resena = await Resena.obtenerResenaPorId(id);

        if (!resena) {
            return res.status(404).json({
                mensaje: 'Reseña no encontrada'
            });
        }

        await Resena.eliminarResena(id);

        res.json({
            mensaje: 'Reseña eliminada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar la reseña',
            error: error.message
        });
    }
};

module.exports = {
    listarResenas,
    obtenerResena,
    registrarResena,
    modificarResena,
    borrarResena
};
