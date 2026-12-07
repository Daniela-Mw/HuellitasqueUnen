
const db = require('../config/database');

// Obtener todas las reseñas
const obtenerResenas = async () => {
    const [resultado] = await db.query(`
        SELECT * FROM resena_calificacion
        ORDER BY id_resena DESC
    `);
    return resultado;
};

// Obtener reseña por ID
const obtenerResenaPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM resena_calificacion WHERE id_resena = ?',
        [id]
    );
    return resultado[0];
};

// Crear reseña
const crearResena = async (datos) => {
    const {
        id_masc,
        id_resc,
        id_adopt,
        id_autor_usr,
        res_rol_evaluado,
        res_puntuacion,
        res_comentario
    } = datos;

    const [resultado] = await db.query(`
        INSERT INTO resena_calificacion
        (id_masc, id_resc, id_adopt, id_autor_usr,
        res_rol_evaluado, res_puntuacion, res_comentario)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
        id_masc,
        id_resc,
        id_adopt,
        id_autor_usr,
        res_rol_evaluado,
        res_puntuacion,
        res_comentario || null
    ]);

    return resultado.insertId;
};

// Actualizar reseña
const actualizarResena = async (id, datos) => {
    const {
        id_masc,
        id_resc,
        id_adopt,
        id_autor_usr,
        res_rol_evaluado,
        res_puntuacion,
        res_comentario
    } = datos;

    const [resultado] = await db.query(`
        UPDATE resena_calificacion SET
        id_masc = ?,
        id_resc = ?,
        id_adopt = ?,
        id_autor_usr = ?,
        res_rol_evaluado = ?,
        res_puntuacion = ?,
        res_comentario = ?
        WHERE id_resena = ?
    `, [
        id_masc,
        id_resc,
        id_adopt,
        id_autor_usr,
        res_rol_evaluado,
        res_puntuacion,
        res_comentario || null,
        id
    ]);

    return resultado.affectedRows;
};

// Eliminar reseña
const eliminarResena = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM resena_calificacion WHERE id_resena = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerResenas,
    obtenerResenaPorId,
    crearResena,
    actualizarResena,
    eliminarResena
};
