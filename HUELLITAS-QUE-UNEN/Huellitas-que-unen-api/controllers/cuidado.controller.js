
const Cuidado = require('../models/cuidado.model');
const db = require('../config/database');

// Validar campos obligatorios
const validarCuidado = (datos) => {
    const campos = [
        'cuid_tit_categoria',
        'cuid_nom_categoria',
        'cuid_autor'
    ];

    for (const campo of campos) {
        if (
            typeof datos[campo] !== 'string' ||
            datos[campo].trim().length === 0 ||
            datos[campo].trim().length > 100
        ) {
            return false;
        }
    }

    return Number.isInteger(Number(datos.id_emp)) &&
        Number(datos.id_emp) > 0;
};

// Obtener todos los cuidados
const obtenerCuidados = async (req, res) => {
    try {
        const cuidados = await Cuidado.obtenerCuidados();

        res.json({
            mensaje: 'Cuidados consultados correctamente',
            datos: cuidados
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los cuidados',
            error: error.message
        });
    }
};

// Obtener cuidado por ID
const obtenerCuidadoPorId = async (req, res) => {
    try {
        const cuidado = await Cuidado.obtenerCuidadoPorId(req.params.id);

        if (!cuidado) {
            return res.status(404).json({
                mensaje: 'Cuidado no encontrado'
            });
        }

        res.json({
            mensaje: 'Cuidado consultado correctamente',
            datos: cuidado
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar el cuidado',
            error: error.message
        });
    }
};

// Crear cuidado
const crearCuidado = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarCuidado(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica los campos obligatorios y el ID del empleado'
            });
        }

        if (
            datos.cuid_imagenes !== undefined &&
            datos.cuid_imagenes !== null &&
            (typeof datos.cuid_imagenes !== 'string' ||
            datos.cuid_imagenes.length > 255)
        ) {
            return res.status(400).json({
                mensaje: 'La imagen debe ser un texto de máximo 255 caracteres'
            });
        }

        const [empleados] = await db.query(
            'SELECT id_emp FROM empleado WHERE id_emp = ?',
            [datos.id_emp]
        );

        if (empleados.length === 0) {
            return res.status(404).json({
                mensaje: 'El empleado indicado no existe'
            });
        }

        const id = await Cuidado.crearCuidado({
            ...datos,
            cuid_tit_categoria: datos.cuid_tit_categoria.trim(),
            cuid_nom_categoria: datos.cuid_nom_categoria.trim(),
            cuid_autor: datos.cuid_autor.trim(),
            cuid_imagenes: datos.cuid_imagenes || null
        });

        res.status(201).json({
            mensaje: 'Cuidado creado correctamente',
            id_cuid: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear el cuidado',
            error: error.message
        });
    }
};

// Actualizar cuidado
const actualizarCuidado = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarCuidado(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica los campos obligatorios y el ID del empleado'
            });
        }

        if (
            datos.cuid_imagenes !== undefined &&
            datos.cuid_imagenes !== null &&
            (typeof datos.cuid_imagenes !== 'string' ||
            datos.cuid_imagenes.length > 255)
        ) {
            return res.status(400).json({
                mensaje: 'La imagen debe ser un texto de máximo 255 caracteres'
            });
        }

        const [empleados] = await db.query(
            'SELECT id_emp FROM empleado WHERE id_emp = ?',
            [datos.id_emp]
        );

        if (empleados.length === 0) {
            return res.status(404).json({
                mensaje: 'El empleado indicado no existe'
            });
        }

        const actualizado = await Cuidado.actualizarCuidado(
            req.params.id,
            {
                ...datos,
                cuid_tit_categoria: datos.cuid_tit_categoria.trim(),
                cuid_nom_categoria: datos.cuid_nom_categoria.trim(),
                cuid_autor: datos.cuid_autor.trim(),
                cuid_imagenes: datos.cuid_imagenes || null
            }
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Cuidado no encontrado o sin cambios'
            });
        }

        res.json({
            mensaje: 'Cuidado actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el cuidado',
            error: error.message
        });
    }
};

// Eliminar cuidado
const eliminarCuidado = async (req, res) => {
    try {
        const eliminado = await Cuidado.eliminarCuidado(req.params.id);

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Cuidado no encontrado'
            });
        }

        res.json({
            mensaje: 'Cuidado eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el cuidado',
            error: error.message
        });
    }
};

module.exports = {
    obtenerCuidados,
    obtenerCuidadoPorId,
    crearCuidado,
    actualizarCuidado,
    eliminarCuidado
};
