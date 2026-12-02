
const db = require('../config/database');

// Listar solicitudes
const obtenerSolicitudes = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM solicitud_adopcion ORDER BY id_soli DESC'
    );

    return resultado;
};

// Buscar solicitud por ID
const obtenerSolicitudPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM solicitud_adopcion WHERE id_soli = ?',
        [id]
    );

    return resultado[0];
};

// Crear solicitud
const crearSolicitud = async (datos) => {
    const {
        id_adopt,
        id_masc,
        soli_estado,
        soli_fecha
    } = datos;

    const [resultado] = await db.query(
        `INSERT INTO solicitud_adopcion
        (id_adopt, id_masc, soli_estado, soli_fecha)
        VALUES (?, ?, ?, ?)`,
        [
            id_adopt,
            id_masc,
            soli_estado ?? 'Pendiente',
            soli_fecha ?? null
        ]
    );

    return resultado.insertId;
};

// Actualizar solicitud
const actualizarSolicitud = async (id, datos) => {
    const {
        id_adopt,
        id_masc,
        soli_estado,
        soli_fecha
    } = datos;

    const [resultado] = await db.query(
        `UPDATE solicitud_adopcion SET
        id_adopt = ?,
        id_masc = ?,
        soli_estado = ?,
        soli_fecha = ?
        WHERE id_soli = ?`,
        [
            id_adopt,
            id_masc,
            soli_estado,
            soli_fecha,
            id
        ]
    );

    return resultado.affectedRows;
};

// Eliminar solicitud
const eliminarSolicitud = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM solicitud_adopcion WHERE id_soli = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerSolicitudes,
    obtenerSolicitudPorId,
    crearSolicitud,
    actualizarSolicitud,
    eliminarSolicitud
};
