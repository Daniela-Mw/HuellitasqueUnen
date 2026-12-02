
const Producto = require('../models/producto.model');

const unidadesPermitidas = [
    'g',
    'kg',
    'ml',
    'l',
    'unidad',
    'bulto'
];

// Validar los datos
const validarDatos = (datos) => {
    if (
        typeof datos.prod_nombre !== 'string' ||
        datos.prod_nombre.trim().length === 0 ||
        datos.prod_nombre.trim().length > 100
    ) {
        return false;
    }

    if (
        datos.prod_descripcion !== undefined &&
        datos.prod_descripcion !== null &&
        (
            typeof datos.prod_descripcion !== 'string' ||
            datos.prod_descripcion.length > 255
        )
    ) {
        return false;
    }

    if (
        datos.prod_tipo !== undefined &&
        datos.prod_tipo !== null &&
        (
            typeof datos.prod_tipo !== 'string' ||
            datos.prod_tipo.length > 50
        )
    ) {
        return false;
    }

    if (
        datos.prod_es_insumo_medico !== undefined &&
        ![0, 1, '0', '1', true, false].includes(
            datos.prod_es_insumo_medico
        )
    ) {
        return false;
    }

    if (
        datos.prod_unidad_medida !== undefined &&
        datos.prod_unidad_medida !== null &&
        !unidadesPermitidas.includes(datos.prod_unidad_medida)
    ) {
        return false;
    }

    return true;
};

// Preparar los datos
const prepararDatos = (datos) => ({
    prod_nombre: datos.prod_nombre.trim(),
    prod_descripcion: datos.prod_descripcion || null,
    prod_tipo: datos.prod_tipo || null,
    prod_es_insumo_medico:
        datos.prod_es_insumo_medico === undefined
            ? 0
            : Number(datos.prod_es_insumo_medico),
    prod_unidad_medida: datos.prod_unidad_medida || null
});

// Obtener todos los productos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.obtenerProductos();

        res.json({
            mensaje: 'Productos consultados correctamente',
            datos: productos
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los productos',
            error: error.message
        });
    }
};

// Obtener producto por ID
const obtenerProductoPorId = async (req, res) => {
    try {
        const producto = await Producto.obtenerProductoPorId(req.params.id);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.json({
            mensaje: 'Producto consultado correctamente',
            datos: producto
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar el producto',
            error: error.message
        });
    }
};

// Crear producto
const crearProducto = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarDatos(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica los datos del producto'
            });
        }

        const id = await Producto.crearProducto(
            prepararDatos(datos)
        );

        res.status(201).json({
            mensaje: 'Producto creado correctamente',
            id_prod: id
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear el producto',
            error: error.message
        });
    }
};

// Actualizar producto
const actualizarProducto = async (req, res) => {
    try {
        const datos = req.body;

        if (!validarDatos(datos)) {
            return res.status(400).json({
                mensaje: 'Verifica los datos del producto'
            });
        }

        const actualizado = await Producto.actualizarProducto(
            req.params.id,
            prepararDatos(datos)
        );

        if (actualizado === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado o sin cambios'
            });
        }

        res.json({
            mensaje: 'Producto actualizado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el producto',
            error: error.message
        });
    }
};

// Eliminar producto
const eliminarProducto = async (req, res) => {
    try {
        const eliminado = await Producto.eliminarProducto(req.params.id);

        if (eliminado === 0) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.json({
            mensaje: 'Producto eliminado correctamente'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar el producto porque está relacionado con un aporte en especie'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar el producto',
            error: error.message
        });
    }
};

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};
