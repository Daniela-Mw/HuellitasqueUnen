
const db = require('../config/database');

// Obtener todas las esterilizaciones
const obtenerEsterilizaciones = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM esterilizacion_info ORDER BY id_ester ASC'
    );
    return resultado;
};

// Obtener esterilización por ID
const obtenerEsterilizacionPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM esterilizacion_info WHERE id_ester = ?',
        [id]
    );
    return resultado[0];
};

// Crear esterilización
const crearEsterilizacion = async (datos) => {
    const [resultado] = await db.query(
        `INSERT INTO esterilizacion_info
        (ester_titulo, ester_descripcion, id_tipo)
        VALUES (?, ?, ?)`,
        [
            datos.ester_titulo,
            datos.ester_descripcion,
            datos.id_tipo
        ]
    );

    return resultado.insertId;
};

// Actualizar esterilización
const actualizarEsterilizacion = async (id, datos) => {
    const [resultado] = await db.query(
        `UPDATE esterilizacion_info SET
        ester_titulo = ?,
        ester_descripcion = ?,
        id_tipo = ?
        WHERE id_ester = ?`,
        [
            datos.ester_titulo,
            datos.ester_descripcion,
            datos.id_tipo,
            id
        ]
    );

    return resultado.affectedRows;
};

// Eliminar esterilización
const eliminarEsterilizacion = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM esterilizacion_info WHERE id_ester = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerEsterilizaciones,
    obtenerEsterilizacionPorId,
    crearEsterilizacion,
    actualizarEsterilizacion,
    eliminarEsterilizacion
};
