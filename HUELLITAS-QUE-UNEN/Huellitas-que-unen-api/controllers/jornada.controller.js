
const Jornada = require('../models/jornada.model');
const db = require('../config/database');

const tiposPermitidos = [
    'Vacunacion',
    'Esterilizacion',
    'Adopcion'
];

// Validar los datos
const validarDatos = (datos) => {
    const camposTexto = [
        ['jor_titulo', 100],
        ['jor_ubicacion', 150],
        ['jor_descripcion', 540]
    ];

    for (const [campo, limite] of camposTexto) {
        if (
            typeof datos[campo] !== 'string' ||
            datos[campo].trim().length === 0 ||
            datos[campo].trim().length > limite
        ) {
            return false;
        }
    }

    if (
        !Number.isInteger(Number(datos.id_emp)) ||
        Number(datos.id_emp) <= 0
    ) {
        return false;
    }

    if (
        typeof datos.jor_fecha !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(datos.jor_fecha)
    ) {
        return false;
    }

    if (
        typeof datos.jor_hora !== 'string' ||
        !/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(datos.jor_hora)
    ) {
        return false;
    }

    if (!tiposPermitidos.includes(datos.jor_tipo)) {
        return false;
    }

    return true;
};

// Verificar que exista el empleado
const verificarEmpleado = async (id) => {
    const [resultado] = await db.query(
        'SELECT id_emp FROM empleado WHERE id_emp = ?',
        [id]
    );

    return resultado.length > 0;
};

// Preparar datos
const prepararDatos = (datos) => ({
    id_emp: datos.id_emp,
    jor_titulo: datos.jor_titulo.trim(),
    jor_fecha: datos.jor_fecha,
    jor_hora: datos.jor_hora,
    jor_ubicacion: datos.jor_ubicacion.trim(),
    jor_tipo: datos.jor_tipo,
    jor_descripcion: datos.jor_descripcion.trim()
});

// Obtener todas las jornadas
const obtenerJornadas = async (req, res) => {
    try {
        const jornadas = await Jornada.obtenerJornadas();

        res.json({
            mensaje: 'Jornadas consultadas correctamente',
            datos: jornadas
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar las jornadas',
            error: error.message
        });
    }
};

// Obtener jornada por ID
const obtenerJornadaPorId = async (req, res) => {
    try {
        const jornada = await Jornada.obtenerJornadaPorId(req.params.id);

        if (!jornada) {
            return res.status(404).json({
                mensaje: 'Jornada no encontrada'
            });
        }

        res.json({
            mensaje: 'Jornada consultada correctamente',
            datos: jornada
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar la jornada',
            error: error.message
        });
    }
};

// Crear jornada
const crearJornada = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarDatos(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica los campos, la fecha, la hora y el tipo de jornada'
            });
        }

        const existeEmpleado = await verificarEmpleado(datos.id_emp);

        if (!existeEmpleado) {
            return res.status(404).json({
                mensaje: 'El empleado indicado no existe'
            });
        }

        const id = await Jornada.crearJornada(prepararDatos(datos));

        res.status(201).json({
            mensaje: 'Jornada creada correctamente',
            id_jor: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear la jornada',
            error: error.message
        });
    }
};

// Actualizar jornada
const actualizarJornada = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarDatos(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica los campos, la fecha, la hora y el tipo de jornada'
            });
        }

        const existeEmpleado = await verificarEmpleado(datos.id_emp);

        if (!existeEmpleado) {
            return res.status(404).json({
                mensaje: 'El empleado indicado no existe'
            });
        }

        const actualizado = await Jornada.actualizarJornada(
            req.params.id,
            prepararDatos(datos)
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Jornada no encontrada o sin cambios'
            });
        }

        res.json({
            mensaje: 'Jornada actualizada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la jornada',
            error: error.message
        });
    }
};

// Eliminar jornada
const eliminarJornada = async (req, res) => {
    try {
        const eliminado = await Jornada.eliminarJornada(req.params.id);

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Jornada no encontrada'
            });
        }

        res.json({
            mensaje: 'Jornada eliminada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar la jornada',
            error: error.message
        });
    }
};

module.exports = {
    obtenerJornadas,
    obtenerJornadaPorId,
    crearJornada,
    actualizarJornada,
    eliminarJornada
};
