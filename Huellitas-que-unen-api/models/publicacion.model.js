
const db = require('../config/database');

// Obtener todas las publicaciones
const obtenerPublicaciones = async () => {
    const [resultado] = await db.query(`
        SELECT * FROM publicacion
        ORDER BY id_publi DESC
    `);
    return resultado;
};

// Obtener publicación por ID
const obtenerPublicacionPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM publicacion WHERE id_publi = ?',
        [id]
    );
    return resultado[0];
};

// Crear publicación
const crearPublicacion = async (datos) => {
    const {
        id_usr,
        id_masc,
        publi_titulo,
        publi_fecha,
        publi_descripcion
    } = datos;

    const [resultado] = await db.query(`
        INSERT INTO publicacion
        (id_usr, id_masc, publi_titulo, publi_fecha, publi_descripcion)
        VALUES (?, ?, ?, COALESCE(?, CURDATE()), ?)
    `, [
        id_usr,
        id_masc,
        publi_titulo,
        publi_fecha || null,
        publi_descripcion || null
    ]);

    return resultado.insertId;
};

// Actualizar publicación
const actualizarPublicacion = async (id, datos) => {
    const {
        id_usr,
        id_masc,
        publi_titulo,
        publi_fecha,
        publi_descripcion
    } = datos;

    const [resultado] = await db.query(`
        UPDATE publicacion SET
        id_usr = ?,
        id_masc = ?,
        publi_titulo = ?,
        publi_fecha = COALESCE(?, publi_fecha),
        publi_descripcion = ?
        WHERE id_publi = ?
    `, [
        id_usr,
        id_masc,
        publi_titulo,
        publi_fecha || null,
        publi_descripcion || null,
        id
    ]);

    return resultado.affectedRows;
};

// Eliminar publicación
const eliminarPublicacion = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM publicacion WHERE id_publi = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerPublicaciones,
    obtenerPublicacionPorId,
    crearPublicacion,
    actualizarPublicacion,
    eliminarPublicacion
};
