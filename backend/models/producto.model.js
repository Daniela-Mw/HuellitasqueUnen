
const db = require('../config/database');

// Obtener todos los productos
const obtenerProductos = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM producto ORDER BY id_prod ASC'
    );
    return resultado;
};

// Obtener producto por ID
const obtenerProductoPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM producto WHERE id_prod = ?',
        [id]
    );
    return resultado[0];
};

// Crear producto
const crearProducto = async (datos) => {
    const [resultado] = await db.query(
        `INSERT INTO producto
        (prod_nombre, prod_descripcion, prod_tipo,
         prod_es_insumo_medico, prod_unidad_medida)
        VALUES (?, ?, ?, ?, ?)`,
        [
            datos.prod_nombre,
            datos.prod_descripcion,
            datos.prod_tipo,
            datos.prod_es_insumo_medico,
            datos.prod_unidad_medida
        ]
    );

    return resultado.insertId;
};

// Actualizar producto
const actualizarProducto = async (id, datos) => {
    const [resultado] = await db.query(
        `UPDATE producto SET
        prod_nombre = ?,
        prod_descripcion = ?,
        prod_tipo = ?,
        prod_es_insumo_medico = ?,
        prod_unidad_medida = ?
        WHERE id_prod = ?`,
        [
            datos.prod_nombre,
            datos.prod_descripcion,
            datos.prod_tipo,
            datos.prod_es_insumo_medico,
            datos.prod_unidad_medida,
            id
        ]
    );

    return resultado.affectedRows;
};

// Eliminar producto
const eliminarProducto = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM producto WHERE id_prod = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};
