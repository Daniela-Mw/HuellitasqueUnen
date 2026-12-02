
const Empleado = require('../models/empleado.model');
const db = require('../config/database');

// Verificar que la persona exista
const personaExiste = async (id) => {
    const [resultado] = await db.query(
        'SELECT id_pers FROM persona WHERE id_pers = ?',
        [id]
    );

    return resultado.length > 0;
};

// Verificar que el cargo exista
const cargoExiste = async (id) => {
    const [resultado] = await db.query(
        'SELECT id_cargo FROM cargo WHERE id_cargo = ?',
        [id]
    );

    return resultado.length > 0;
};

// Validar los datos del empleado
const validarEmpleado = async (id_pers, id_cargo) => {
    if (!Number.isInteger(Number(id_pers)) || Number(id_pers) <= 0) {
        return 'Debes proporcionar un id_pers válido';
    }

    if (!Number.isInteger(Number(id_cargo)) || Number(id_cargo) <= 0) {
        return 'Debes proporcionar un id_cargo válido';
    }

    if (!(await personaExiste(id_pers))) {
        return 'La persona indicada no existe';
    }

    if (!(await cargoExiste(id_cargo))) {
        return 'El cargo indicado no existe';
    }

    return null;
};

// Obtener todos los empleados
const obtenerEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.obtenerEmpleados();

        res.json({
            mensaje: 'Empleados consultados correctamente',
            datos: empleados
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los empleados',
            error: error.message
        });
    }
};

// Obtener empleado por ID
const obtenerEmpleadoPorId = async (req, res) => {
    try {
        const empleado = await Empleado.obtenerEmpleadoPorId(req.params.id);

        if (!empleado) {
            return res.status(404).json({
                mensaje: 'Empleado no encontrado'
            });
        }

        res.json({
            mensaje: 'Empleado consultado correctamente',
            datos: empleado
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar el empleado',
            error: error.message
        });
    }
};

// Crear empleado
const crearEmpleado = async (req, res) => {
    try {
        const { id_pers, id_cargo } = req.body;

        const errorValidacion = await validarEmpleado(id_pers, id_cargo);

        if (errorValidacion) {
            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        const id = await Empleado.crearEmpleado({
            id_pers: Number(id_pers),
            id_cargo: Number(id_cargo)
        });

        res.status(201).json({
            mensaje: 'Empleado registrado correctamente',
            id_emp: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar el empleado',
            error: error.message
        });
    }
};

// Actualizar empleado
const actualizarEmpleado = async (req, res) => {
    try {
        const { id_pers, id_cargo } = req.body;

        const errorValidacion = await validarEmpleado(id_pers, id_cargo);

        if (errorValidacion) {
            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        const actualizado = await Empleado.actualizarEmpleado(
            req.params.id,
            {
                id_pers: Number(id_pers),
                id_cargo: Number(id_cargo)
            }
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Empleado no encontrado o sin cambios'
            });
        }

        res.json({
            mensaje: 'Empleado actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el empleado',
            error: error.message
        });
    }
};

// Eliminar empleado
const eliminarEmpleado = async (req, res) => {
    try {
        const eliminado = await Empleado.eliminarEmpleado(req.params.id);

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Empleado no encontrado'
            });
        }

        res.json({
            mensaje: 'Empleado eliminado correctamente'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar el empleado porque tiene registros relacionados'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar el empleado',
            error: error.message
        });
    }
};

module.exports = {
    obtenerEmpleados,
    obtenerEmpleadoPorId,
    crearEmpleado,
    actualizarEmpleado,
    eliminarEmpleado
};
