
const Publicacion = require('../models/publicacion.model');
const db = require('../config/database');

// Obtener todas las publicaciones
const listarPublicaciones = async (req, res) => {
    try {
        const publicaciones = await Publicacion.obtenerPublicaciones();

        res.json({
            mensaje: 'Publicaciones obtenidas correctamente',
            datos: publicaciones
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener las publicaciones',
            error: error.message
        });
    }
};

// Obtener publicación por ID
const obtenerPublicacion = async (req, res) => {
    try {
        const publicacion = await Publicacion.obtenerPublicacionPorId(
            req.params.id
        );

        if (!publicacion) {
            return res.status(404).json({
                mensaje: 'Publicación no encontrada'
            });
        }

        res.json({
            mensaje: 'Publicación encontrada',
            datos: publicacion
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener la publicación',
            error: error.message
        });
    }
};

// Crear publicación
const registrarPublicacion = async (req, res) => {
    try {
        const {
            id_usr,
            id_masc,
            publi_titulo,
            publi_fecha,
            publi_descripcion
        } = req.body;

        if (!id_usr || !id_masc || !publi_titulo) {
            return res.status(400).json({
                mensaje: 'Los campos id_usr, id_masc y publi_titulo son obligatorios'
            });
        }

        if (typeof publi_titulo !== 'string' ||
            publi_titulo.trim().length > 150 ||
            publi_titulo.trim().length === 0) {
            return res.status(400).json({
                mensaje: 'El título debe tener entre 1 y 150 caracteres'
            });
        }

        if (publi_descripcion &&
            (typeof publi_descripcion !== 'string' ||
            publi_descripcion.length > 500)) {
            return res.status(400).json({
                mensaje: 'La descripción no puede superar los 500 caracteres'
            });
        }

        // Verificar que el usuario exista
        const [usuario] = await db.query(
            'SELECT id_usr FROM usuario WHERE id_usr = ?',
            [id_usr]
        );

        if (usuario.length === 0) {
            return res.status(404).json({
                mensaje: 'El usuario indicado no existe'
            });
        }

        // Verificar que la mascota exista
        const [mascota] = await db.query(
            'SELECT id_masc FROM mascota WHERE id_masc = ?',
            [id_masc]
        );

        if (mascota.length === 0) {
            return res.status(404).json({
                mensaje: 'La mascota indicada no existe'
            });
        }

        const id = await Publicacion.crearPublicacion({
            id_usr,
            id_masc,
            publi_titulo: publi_titulo.trim(),
            publi_fecha,
            publi_descripcion
        });

        res.status(201).json({
            mensaje: 'Publicación registrada correctamente',
            id_publi: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar la publicación',
            error: error.message
        });
    }
};

// Actualizar publicación
const modificarPublicacion = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            id_usr,
            id_masc,
            publi_titulo,
            publi_fecha,
            publi_descripcion
        } = req.body;

        if (!id_usr || !id_masc || !publi_titulo) {
            return res.status(400).json({
                mensaje: 'Debes enviar id_usr, id_masc y publi_titulo'
            });
        }

        if (typeof publi_titulo !== 'string' ||
            publi_titulo.trim().length === 0 ||
            publi_titulo.trim().length > 150) {
            return res.status(400).json({
                mensaje: 'El título debe tener entre 1 y 150 caracteres'
            });
        }

        if (publi_descripcion &&
            (typeof publi_descripcion !== 'string' ||
            publi_descripcion.length > 500)) {
            return res.status(400).json({
                mensaje: 'La descripción no puede superar los 500 caracteres'
            });
        }

        const publicacion = await Publicacion.obtenerPublicacionPorId(id);

        if (!publicacion) {
            return res.status(404).json({
                mensaje: 'Publicación no encontrada'
            });
        }

        const [usuario] = await db.query(
            'SELECT id_usr FROM usuario WHERE id_usr = ?',
            [id_usr]
        );

        if (usuario.length === 0) {
            return res.status(404).json({
                mensaje: 'El usuario indicado no existe'
            });
        }

        const [mascota] = await db.query(
            'SELECT id_masc FROM mascota WHERE id_masc = ?',
            [id_masc]
        );

        if (mascota.length === 0) {
            return res.status(404).json({
                mensaje: 'La mascota indicada no existe'
            });
        }

        await Publicacion.actualizarPublicacion(id, {
            id_usr,
            id_masc,
            publi_titulo: publi_titulo.trim(),
            publi_fecha,
            publi_descripcion
        });

        res.json({
            mensaje: 'Publicación actualizada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la publicación',
            error: error.message
        });
    }
};

// Eliminar publicación
const borrarPublicacion = async (req, res) => {
    try {
        const { id } = req.params;

        const publicacion = await Publicacion.obtenerPublicacionPorId(id);

        if (!publicacion) {
            return res.status(404).json({
                mensaje: 'Publicación no encontrada'
            });
        }

        await Publicacion.eliminarPublicacion(id);

        res.json({
            mensaje: 'Publicación eliminada correctamente'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar esta publicación porque está relacionada con otros registros'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar la publicación',
            error: error.message
        });
    }
};

module.exports = {
    listarPublicaciones,
    obtenerPublicacion,
    registrarPublicacion,
    modificarPublicacion,
    borrarPublicacion
};
