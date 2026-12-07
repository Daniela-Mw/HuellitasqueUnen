
const Solicitud = require('../models/solicitudAdopcion.model');

// Validar identificadores
const validarId = (id) => {
    return Number.isInteger(Number(id)) && Number(id) > 0;
};

// Validar datos
const validarDatos = (datos) => {
    const {
        id_adopt,
        id_masc,
        soli_estado,
        soli_fecha
    } = datos;

    if (!validarId(id_adopt) || !validarId(id_masc)) {
        return 'Los identificadores del adoptante y la mascota son obligatorios y deben ser válidos';
    }

    if (
        soli_estado !== undefined &&
        !['Pendiente', 'Aprobada', 'Rechazada'].includes(soli_estado)
    ) {
        return 'El estado debe ser Pendiente, Aprobada o Rechazada';
    }

    if (
        soli_fecha !== undefined &&
        soli_fecha !== null &&
        !/^\d{4}-\d{2}-\d{2}$/.test(soli_fecha)
    ) {
        return 'La fecha debe tener el formato AAAA-MM-DD';
    }

    return null;
};

// Listar solicitudes
exports.listarSolicitudes = async (req, res) => {
    try {
        const resultado = await Solicitud.obtenerSolicitudes();

        res.json(resultado);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar las solicitudes',
            error: error.message
        });
    }
};

// Consultar solicitud por ID
exports.obtenerSolicitud = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El identificador no es válido'
            });
        }

        const resultado = await Solicitud.obtenerSolicitudPorId(id);

        if (!resultado) {
            return res.status(404).json({
                mensaje: 'Solicitud no encontrada'
            });
        }

        res.json(resultado);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar la solicitud',
            error: error.message
        });
    }
};

// Registrar solicitud
exports.registrarSolicitud = async (req, res) => {
    try {
        const datos = req.body;
        const errorValidacion = validarDatos(datos);

        if (errorValidacion) {
            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        const id = await Solicitud.crearSolicitud(datos);

        res.status(201).json({
            mensaje: 'Solicitud registrada correctamente',
            id_soli: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar la solicitud',
            error: error.message
        });
    }
};

// Actualizar solicitud
exports.modificarSolicitud = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El identificador no es válido'
            });
        }

        // Consultar la solicitud existente
        const existe = await Solicitud.obtenerSolicitudPorId(id);

        if (!existe) {
            return res.status(404).json({
                mensaje: 'Solicitud no encontrada'
            });
        }

        // Conservar los datos que no se están modificando
        const datosActualizados = {
            ...existe,
            ...req.body
        };

        // Validar los datos completos
        const errorValidacion = validarDatos(datosActualizados);

        if (errorValidacion) {
            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        await Solicitud.actualizarSolicitud(id, datosActualizados);

        res.json({
            mensaje: 'Solicitud actualizada correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la solicitud',
            error: error.message
        });
    }
};

// Eliminar solicitud
exports.borrarSolicitud = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El identificador no es válido'
            });
        }

        const resultado = await Solicitud.eliminarSolicitud(id);

        if (resultado === 0) {
            return res.status(404).json({
                mensaje: 'Solicitud no encontrada'
            });
        }

        res.json({
            mensaje: 'Solicitud eliminada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar la solicitud',
            error: error.message
        });
    }
};
