
const Rol = require('../models/rol.model');

// Listar todos los roles
const listarRoles = async (req, res) => {
    try {
        const roles = await Rol.obtenerRoles();

        res.json({
            mensaje: 'Roles obtenidos correctamente',
            datos: roles
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los roles',
            error: error.message
        });
    }
};

// Obtener rol por ID
const obtenerRol = async (req, res) => {
    try {
        const rol = await Rol.obtenerRolPorId(req.params.id);

        if (!rol) {
            return res.status(404).json({
                mensaje: 'Rol no encontrado'
            });
        }

        res.json({
            mensaje: 'Rol encontrado',
            datos: rol
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar el rol',
            error: error.message
        });
    }
};

// Registrar rol
const registrarRol = async (req, res) => {
    try {
        const { rol_nombre } = req.body;

        if (!rol_nombre || typeof rol_nombre !== 'string' ||
            rol_nombre.trim().length === 0) {
            return res.status(400).json({
                mensaje: 'El nombre del rol es obligatorio'
            });
        }

        if (rol_nombre.trim().length > 50) {
            return res.status(400).json({
                mensaje: 'El nombre no puede superar los 50 caracteres'
            });
        }

        const id = await Rol.crearRol({
            rol_nombre: rol_nombre.trim()
        });

        res.status(201).json({
            mensaje: 'Rol registrado correctamente',
            id_rol: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar el rol',
            error: error.message
        });
    }
};

// Actualizar rol
const modificarRol = async (req, res) => {
    try {
        const { id } = req.params;
        const { rol_nombre } = req.body;

        if (!rol_nombre || typeof rol_nombre !== 'string' ||
            rol_nombre.trim().length === 0) {
            return res.status(400).json({
                mensaje: 'El nombre del rol es obligatorio'
            });
        }

        if (rol_nombre.trim().length > 50) {
            return res.status(400).json({
                mensaje: 'El nombre no puede superar los 50 caracteres'
            });
        }

        const rol = await Rol.obtenerRolPorId(id);

        if (!rol) {
            return res.status(404).json({
                mensaje: 'Rol no encontrado'
            });
        }

        await Rol.actualizarRol(id, {
            rol_nombre: rol_nombre.trim()
        });

        res.json({
            mensaje: 'Rol actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el rol',
            error: error.message
        });
    }
};

// Eliminar rol
const borrarRol = async (req, res) => {
    try {
        const { id } = req.params;

        const rol = await Rol.obtenerRolPorId(id);

        if (!rol) {
            return res.status(404).json({
                mensaje: 'Rol no encontrado'
            });
        }

        await Rol.eliminarRol(id);

        res.json({
            mensaje: 'Rol eliminado correctamente'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar el rol porque está relacionado con usuarios'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar el rol',
            error: error.message
        });
    }
};

module.exports = {
    listarRoles,
    obtenerRol,
    registrarRol,
    modificarRol,
    borrarRol
};
