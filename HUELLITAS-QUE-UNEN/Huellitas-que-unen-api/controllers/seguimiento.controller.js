
const Seguimiento = require('../models/seguimiento.model');

// Validar identificadores
const validarId = (id) => {
    return Number.isInteger(Number(id)) && Number(id) > 0;
};

// Validar datos del seguimiento
const validarDatos = (datos) => {
    const {
        id_masc,
        id_adopt,
        id_resc,
        seg_hito,
        seg_fecha_programada,
        seg_estado_hito,
        seg_estado_mascota,
        seg_validado
    } = datos;

    if (
        !validarId(id_masc) ||
        !validarId(id_adopt) ||
        !validarId(id_resc)
    ) {
        return 'Los identificadores de mascota, adoptante y rescatista son obligatorios y deben ser válidos';
    }

    if (!['6 meses', '12 meses'].includes(seg_hito)) {
        return 'El hito debe ser 6 meses o 12 meses';
    }

    if (!seg_fecha_programada) {
        return 'La fecha programada es obligatoria';
    }

    if (
        seg_estado_hito &&
        !['Programado', 'Completado', 'Vencido', 'Observado'].includes(seg_estado_hito)
    ) {
        return 'El estado del hito no es válido';
    }

    if (
        seg_estado_mascota &&
        !['Excelente', 'Bueno', 'Regular', 'Requiere atencion'].includes(seg_estado_mascota)
    ) {
        return 'El estado de la mascota no es válido';
    }

    if (
        seg_validado !== undefined &&
        ![0, 1, '0', '1'].includes(seg_validado)
    ) {
        return 'El campo seg_validado solamente acepta 0 o 1';
    }

    return null;
};

// Listar todos los seguimientos
exports.listarSeguimientos = async (req, res) => {
    try {
        const resultado = await Seguimiento.obtenerSeguimientos();

        res.json(resultado);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los seguimientos',
            error: error.message
        });
    }
};

// Consultar un seguimiento
exports.obtenerSeguimiento = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El identificador no es válido'
            });
        }

        const resultado = await Seguimiento.obtenerSeguimientoPorId(id);

        if (!resultado) {
            return res.status(404).json({
                mensaje: 'Seguimiento no encontrado'
            });
        }

        res.json(resultado);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar el seguimiento',
            error: error.message
        });
    }
};

// Registrar un seguimiento
exports.registrarSeguimiento = async (req, res) => {
    try {
        const datos = req.body;
        const errorValidacion = validarDatos(datos);

        if (errorValidacion) {
            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        const id = await Seguimiento.crearSeguimiento(datos);

        res.status(201).json({
            mensaje: 'Seguimiento registrado correctamente',
            id_seguimiento: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar el seguimiento',
            error: error.message
        });
    }
};

// Actualizar un seguimiento
exports.modificarSeguimiento = async (req, res) => {
    try {
        const { id } = req.params;
        const datos = req.body;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El identificador no es válido'
            });
        }

        const errorValidacion = validarDatos(datos);

        if (errorValidacion) {
            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        const existe = await Seguimiento.obtenerSeguimientoPorId(id);

        if (!existe) {
            return res.status(404).json({
                mensaje: 'Seguimiento no encontrado'
            });
        }

        await Seguimiento.actualizarSeguimiento(id, datos);

        res.json({
            mensaje: 'Seguimiento actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el seguimiento',
            error: error.message
        });
    }
};

// Eliminar un seguimiento
exports.borrarSeguimiento = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El identificador no es válido'
            });
        }

        const resultado = await Seguimiento.eliminarSeguimiento(id);

        if (resultado === 0) {
            return res.status(404).json({
                mensaje: 'Seguimiento no encontrado'
            });
        }

        res.json({
            mensaje: 'Seguimiento eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el seguimiento',
            error: error.message
        });
    }
};
