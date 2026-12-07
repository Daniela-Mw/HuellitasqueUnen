
const Adoptante = require('../models/adoptante.model')

// Listar adoptantes
const listarAdoptantes = async (req, res) => {
    try {
        const resultados = await Adoptante.obtenerAdoptantes()
        res.status(200).json(resultados)
    } catch (error) {
        console.error('Error al listar adoptantes:', error)
        res.status(500).json({
            mensaje: 'Error al consultar los adoptantes'
        })
    }
}

// Buscar adoptante por ID
const buscarAdoptante = async (req, res) => {
    try {
        const { id } = req.params

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID debe ser numérico'
            })
        }

        const resultado = await Adoptante.obtenerAdoptantePorId(id)

        if (!resultado) {
            return res.status(404).json({
                mensaje: 'Adoptante no encontrado'
            })
        }

        res.status(200).json(resultado)

    } catch (error) {
        console.error('Error al buscar adoptante:', error)
        res.status(500).json({
            mensaje: 'Error al consultar el adoptante'
        })
    }
}

// Registrar adoptante
const crearAdoptante = async (req, res) => {
    try {
        const {
            id_pers,
            adopt_estrato,
            adopt_tipo_vivienda,
            adopt_experiencia_mascotas
        } = req.body

        if (!id_pers || !adopt_tipo_vivienda ||
            !adopt_experiencia_mascotas) {
            return res.status(400).json({
                mensaje: 'Los campos obligatorios están incompletos'
            })
        }

        if (!Number.isInteger(Number(id_pers)) ||
            Number(id_pers) <= 0) {
            return res.status(400).json({
                mensaje: 'El ID de persona no es válido'
            })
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
            })
        }

        if (!['Casa', 'Apartamento', 'Finca'].includes(adopt_tipo_vivienda)) {
            return res.status(400).json({
                mensaje: 'El tipo de vivienda no es válido'
            })
        }

        if (!['Si', 'No'].includes(adopt_experiencia_mascotas)) {
            return res.status(400).json({
                mensaje: 'La experiencia con mascotas debe ser Si o No'
            })
        }

        const datos = {
            id_pers,
            adopt_estrato: adopt_estrato ?? null,
            adopt_tipo_vivienda,
            adopt_experiencia_mascotas
        }

        const resultado = await Adoptante.registrarAdoptante(datos)

        res.status(201).json({
            mensaje: 'Adoptante registrado correctamente',
            id_adopt: resultado.insertId
        })

    } catch (error) {
        console.error('Error al registrar adoptante:', error)

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensaje: 'Esta persona ya está registrada como adoptante'
            })
        }

        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({
                mensaje: 'La persona indicada no existe'
            })
        }

        res.status(500).json({
            mensaje: 'Error al registrar el adoptante'
        })
    }
}

// Actualizar adoptante
const editarAdoptante = async (req, res) => {
    try {
        const { id } = req.params

        const {
            adopt_estrato,
            adopt_tipo_vivienda,
            adopt_experiencia_mascotas
        } = req.body

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID debe ser numérico'
            })
        }

        if (!['Casa', 'Apartamento', 'Finca'].includes(adopt_tipo_vivienda)) {
            return res.status(400).json({
                mensaje: 'El tipo de vivienda no es válido'
            })
        }

        if (!['Si', 'No'].includes(adopt_experiencia_mascotas)) {
            return res.status(400).json({
                mensaje: 'La experiencia con mascotas debe ser Si o No'
            })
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
            })
        }

        const datos = {
            adopt_estrato: adopt_estrato ?? null,
            adopt_tipo_vivienda,
            adopt_experiencia_mascotas
        }

        const resultado = await Adoptante.actualizarAdoptante(id, datos)

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Adoptante no encontrado'
            })
        }

        res.status(200).json({
            mensaje: 'Adoptante actualizado correctamente'
        })

    } catch (error) {
        console.error('Error al actualizar adoptante:', error)
        res.status(500).json({
            mensaje: 'Error al actualizar el adoptante'
        })
    }
}

// Eliminar adoptante
const borrarAdoptante = async (req, res) => {
    try {
        const { id } = req.params

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                mensaje: 'El ID debe ser numérico'
            })
        }

        const resultado = await Adoptante.eliminarAdoptante(id)

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Adoptante no encontrado'
            })
        }

        res.status(200).json({
            mensaje: 'Adoptante eliminado correctamente'
        })

    } catch (error) {
        console.error('Error al eliminar adoptante:', error)

        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar porque tiene registros relacionados'
            })
        }

        res.status(500).json({
            mensaje: 'Error al eliminar el adoptante'
        })
    }
}

module.exports = {
    listarAdoptantes,
    buscarAdoptante,
    crearAdoptante,
    editarAdoptante,
    borrarAdoptante
}
