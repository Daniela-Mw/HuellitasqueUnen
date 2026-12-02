
const Adoptante = require('../models/adoptante.model');

// Listar adoptantes
const listarAdoptantes = (req, res) => {
    Adoptante.obtenerAdoptantes((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar los adoptantes'
            });
        }

        res.status(200).json(resultados);
    });
};

// Buscar adoptante por ID
const buscarAdoptante = (req, res) => {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
        return res.status(400).json({
            mensaje: 'El ID debe ser numérico'
        });
    }

    Adoptante.obtenerAdoptantePorId(id, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar el adoptante'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'Adoptante no encontrado'
            });
        }

        res.status(200).json(resultados[0]);
    });
};

// Registrar adoptante
const crearAdoptante = (req, res) => {
    const {
        id_pers,
        adopt_estrato,
        adopt_tipo_vivienda,
        adopt_experiencia_mascotas
    } = req.body;

    if (!id_pers || !adopt_tipo_vivienda ||
        !adopt_experiencia_mascotas) {
        return res.status(400).json({
            mensaje: 'Los campos obligatorios están incompletos'
        });
    }

    if (!Number.isInteger(Number(id_pers)) ||
        Number(id_pers) <= 0) {
        return res.status(400).json({
            mensaje: 'El ID de persona no es válido'
        });
    }

    if (
        adopt_estrato !== null &&
        adopt_estrato !== undefined &&
        (!Number.isInteger(Number(adopt_estrato)) ||
        Number(adopt_estrato) < 0 ||
        Number(adopt_estrato) > 255)
    ) {
        return res.status(400).json({
            mensaje: 'El estrato no es válido'
        });
    }

    if (!['Casa', 'Apartamento', 'Finca'].includes(adopt_tipo_vivienda)) {
        return res.status(400).json({
            mensaje: 'El tipo de vivienda no es válido'
        });
    }

    if (!['Si', 'No'].includes(adopt_experiencia_mascotas)) {
        return res.status(400).json({
            mensaje: 'La experiencia con mascotas debe ser Si o No'
        });
    }

    const datos = {
        id_pers,
        adopt_estrato: adopt_estrato ?? null,
        adopt_tipo_vivienda,
        adopt_experiencia_mascotas
    };

    Adoptante.registrarAdoptante(datos, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    mensaje: 'Esta persona ya está registrada como adoptante'
                });
            }

            if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                return res.status(400).json({
                    mensaje: 'La persona indicada no existe'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al registrar el adoptante'
            });
        }

        res.status(201).json({
            mensaje: 'Adoptante registrado correctamente',
            id_adopt: resultado.insertId
        });
    });
};

// Actualizar adoptante
const editarAdoptante = (req, res) => {
    const { id } = req.params;
    const {
        adopt_estrato,
        adopt_tipo_vivienda,
        adopt_experiencia_mascotas
    } = req.body;

    if (!/^\d+$/.test(id)) {
        return res.status(400).json({
            mensaje: 'El ID debe ser numérico'
        });
    }

    if (!['Casa', 'Apartamento', 'Finca'].includes(adopt_tipo_vivienda)) {
        return res.status(400).json({
            mensaje: 'El tipo de vivienda no es válido'
        });
    }

    if (!['Si', 'No'].includes(adopt_experiencia_mascotas)) {
        return res.status(400).json({
            mensaje: 'La experiencia con mascotas debe ser Si o No'
        });
    }

    if (
        adopt_estrato !== null &&
        adopt_estrato !== undefined &&
        (!Number.isInteger(Number(adopt_estrato)) ||
        Number(adopt_estrato) < 0 ||
        Number(adopt_estrato) > 255)
    ) {
        return res.status(400).json({
            mensaje: 'El estrato no es válido'
        });
    }

    const datos = {
        adopt_estrato: adopt_estrato ?? null,
        adopt_tipo_vivienda,
        adopt_experiencia_mascotas
    };

    Adoptante.actualizarAdoptante(id, datos, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al actualizar el adoptante'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Adoptante no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Adoptante actualizado correctamente'
        });
    });
};

// Eliminar adoptante
const borrarAdoptante = (req, res) => {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
        return res.status(400).json({
            mensaje: 'El ID debe ser numérico'
        });
    }

    Adoptante.eliminarAdoptante(id, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_ROW_IS_REFERENCED_2') {
                return res.status(409).json({
                    mensaje: 'No se puede eliminar porque tiene registros relacionados'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al eliminar el adoptante'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Adoptante no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Adoptante eliminado correctamente'
        });
    });
};

module.exports = {
    listarAdoptantes,
    buscarAdoptante,
    crearAdoptante,
    editarAdoptante,
    borrarAdoptante
};
