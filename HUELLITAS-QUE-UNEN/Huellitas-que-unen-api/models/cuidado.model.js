
const db = require('../config/database');

// Obtener todos los cuidados
const obtenerCuidados = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM cuidado ORDER BY id_cuid ASC'
    );
    return resultado;
};

// Obtener cuidado por ID
const obtenerCuidadoPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM cuidado WHERE id_cuid = ?',
        [id]
    );
    return resultado[0];
};

// Crear cuidado
const crearCuidado = async (cuidado) => {
    const [resultado] = await db.query(
        `INSERT INTO cuidado
        (id_emp, cuid_tit_categoria, cuid_nom_categoria, cuid_autor, cuid_imagenes)
        VALUES (?, ?, ?, ?, ?)`,
        [
            cuidado.id_emp,
            cuidado.cuid_tit_categoria,
            cuidado.cuid_nom_categoria,
            cuidado.cuid_autor,
            cuidado.cuid_imagenes
        ]
    );

    return resultado.insertId;
};

// Actualizar cuidado
const actualizarCuidado = async (id, cuidado) => {
    const [resultado] = await db.query(
        `UPDATE cuidado SET
        id_emp = ?,
        cuid_tit_categoria = ?,
        cuid_nom_categoria = ?,
        cuid_autor = ?,
        cuid_imagenes = ?
        WHERE id_cuid = ?`,
        [
            cuidado.id_emp,
            cuidado.cuid_tit_categoria,
            cuidado.cuid_nom_categoria,
            cuidado.cuid_autor,
            cuidado.cuid_imagenes,
            id
        ]
    );

    return resultado.affectedRows;
};

// Eliminar cuidado
const eliminarCuidado = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM cuidado WHERE id_cuid = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerCuidados,
    obtenerCuidadoPorId,
    crearCuidado,
    actualizarCuidado,
    eliminarCuidado
};
