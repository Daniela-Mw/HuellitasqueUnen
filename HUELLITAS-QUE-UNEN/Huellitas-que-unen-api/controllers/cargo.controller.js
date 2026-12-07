
const Cargo = require('../models/cargo.model');

// Validar nombre del cargo
const validarNombre = (nombre) => {
    return typeof nombre === 'string' &&
        nombre.trim().length > 0 &&
        nombre.trim().length <= 50;
};

// Obtener todos los cargos
const obtenerCargos = async (req, res) => {
    try {
        const cargos = await Cargo.obtenerCargos();

        res.json({
            mensaje: 'Cargos consultados correctamente',
            datos: cargos
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los cargos',
            error: error.message
        });
    }
};

// Obtener cargo por ID
const obtenerCargoPorId = async (req, res) => {
    try {
        const cargo = await Cargo.obtenerCargoPorId(req.params.id);

        if (!cargo) {
            return res.status(404).json({
                mensaje: 'Cargo no encontrado'
            });
        }

        res.json({
            mensaje: 'Cargo consultado correctamente',
            datos: cargo
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar el cargo',
            error: error.message
        });
    }
};

// Crear cargo
const crearCargo = async (req, res) => {
    try {
        const { cargo_nombre } = req.body;

        if (!validarNombre(cargo_nombre)) {
            return res.status(400).json({
                mensaje: 'El nombre del cargo es obligatorio y debe tener máximo 50 caracteres'
            });
        }

        const id = await Cargo.crearCargo({
            cargo_nombre: cargo_nombre.trim()
        });

        res.status(201).json({
            mensaje: 'Cargo creado correctamente',
            id_cargo: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear el cargo',
            error: error.message
        });
    }
};

// Actualizar cargo
const actualizarCargo = async (req, res) => {
    try {
        const { cargo_nombre } = req.body;

        if (!validarNombre(cargo_nombre)) {
            return res.status(400).json({
                mensaje: 'El nombre del cargo es obligatorio y debe tener máximo 50 caracteres'
            });
        }

        const actualizado = await Cargo.actualizarCargo(
            req.params.id,
            { cargo_nombre: cargo_nombre.trim() }
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Cargo no encontrado o sin cambios'
            });
        }

        res.json({
            mensaje: 'Cargo actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el cargo',
            error: error.message
        });
    }
};

// Eliminar cargo
const eliminarCargo = async (req, res) => {
    try {
        const eliminado = await Cargo.eliminarCargo(req.params.id);

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Cargo no encontrado'
            });
        }

        res.json({
            mensaje: 'Cargo eliminado correctamente'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar el cargo porque está asignado a uno o varios empleados'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar el cargo',
            error: error.message
        });
    }
};

module.exports = {
    obtenerCargos,
    obtenerCargoPorId,
    crearCargo,
    actualizarCargo,
    eliminarCargo
};
