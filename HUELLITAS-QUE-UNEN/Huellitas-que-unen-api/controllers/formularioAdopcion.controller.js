
const Formulario = require('../models/formularioAdopcion.model');
const db = require('../config/database');

// Validar los datos del formulario
const validarDatos = (datos) => {
    if (
        !Number.isInteger(Number(datos.id_soli)) ||
        Number(datos.id_soli) <= 0
    ) {
        return false;
    }

    if (
        datos.form_respuestas !== undefined &&
        datos.form_respuestas !== null &&
        (
            typeof datos.form_respuestas !== 'string' ||
            datos.form_respuestas.length > 1000
        )
    ) {
        return false;
    }

    if (
        datos.form_fecha !== undefined &&
        datos.form_fecha !== null &&
        (
            typeof datos.form_fecha !== 'string' ||
            !/^\d{4}-\d{2}-\d{2}$/.test(datos.form_fecha)
        )
    ) {
        return false;
    }

    return true;
};

// Verificar que exista la solicitud
const verificarSolicitud = async (id) => {
    const [resultado] = await db.query(
        'SELECT id_soli FROM solicitud_adopcion WHERE id_soli = ?',
        [id]
    );

    return resultado.length > 0;
};

// Obtener todos los formularios
const obtenerFormularios = async (req, res) => {
    try {
        const formularios = await Formulario.obtenerFormularios();

        res.json({
            mensaje: 'Formularios consultados correctamente',
            datos: formularios
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los formularios',
            error: error.message
        });
    }
};

// Obtener formulario por ID
const obtenerFormularioPorId = async (req, res) => {
    try {
        const formulario = await Formulario.obtenerFormularioPorId(
            req.params.id
        );

        if (!formulario) {
            return res.status(404).json({
                mensaje: 'Formulario no encontrado'
            });
        }

        res.json({
            mensaje: 'Formulario consultado correctamente',
            datos: formulario
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar el formulario',
            error: error.message
        });
    }
};

// Crear formulario
const crearFormulario = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarDatos(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica el ID de solicitud, la fecha y las respuestas'
            });
        }

        const existe = await verificarSolicitud(datos.id_soli);

        if (!existe) {
            return res.status(404).json({
                mensaje: 'La solicitud de adopción indicada no existe'
            });
        }

        const id = await Formulario.crearFormulario(datos);

        res.status(201).json({
            mensaje: 'Formulario creado correctamente',
            id_form: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear el formulario',
            error: error.message
        });
    }
};

// Actualizar formulario
const actualizarFormulario = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarDatos(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica el ID de solicitud, la fecha y las respuestas'
            });
        }

        const existe = await verificarSolicitud(datos.id_soli);

        if (!existe) {
            return res.status(404).json({
                mensaje: 'La solicitud de adopción indicada no existe'
            });
        }

        const actualizado = await Formulario.actualizarFormulario(
            req.params.id,
            datos
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Formulario no encontrado o sin cambios'
            });
        }

        res.json({
            mensaje: 'Formulario actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el formulario',
            error: error.message
        });
    }
};

// Eliminar formulario
const eliminarFormulario = async (req, res) => {
    try {
        const eliminado = await Formulario.eliminarFormulario(
            req.params.id
        );

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Formulario no encontrado'
            });
        }

        res.json({
            mensaje: 'Formulario eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el formulario',
            error: error.message
        });
    }
};

module.exports = {
    obtenerFormularios,
    obtenerFormularioPorId,
    crearFormulario,
    actualizarFormulario,
    eliminarFormulario
};
