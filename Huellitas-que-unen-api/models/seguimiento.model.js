
const db = require('../config/database');

// Listar seguimientos
const obtenerSeguimientos = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM seguimiento_post_adopcion ORDER BY id_seguimiento DESC'
    );
    return resultado;
};

// Buscar seguimiento por ID
const obtenerSeguimientoPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM seguimiento_post_adopcion WHERE id_seguimiento = ?',
        [id]
    );
    return resultado[0];
};

// Crear seguimiento
const crearSeguimiento = async (datos) => {
    const {
        id_masc,
        id_adopt,
        id_resc,
        seg_hito,
        seg_fecha_programada,
        seg_fecha_reporte,
        seg_estado_hito,
        seg_estado_mascota,
        seg_alimentacion,
        seg_comportamiento,
        seg_observaciones,
        seg_validado
    } = datos;

    const [resultado] = await db.query(
        `INSERT INTO seguimiento_post_adopcion
        (id_masc, id_adopt, id_resc, seg_hito,
        seg_fecha_programada, seg_fecha_reporte,
        seg_estado_hito, seg_estado_mascota,
        seg_alimentacion, seg_comportamiento,
        seg_observaciones, seg_validado)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            id_masc,
            id_adopt,
            id_resc,
            seg_hito,
            seg_fecha_programada,
            seg_fecha_reporte ?? null,
            seg_estado_hito ?? 'Programado',
            seg_estado_mascota ?? null,
            seg_alimentacion ?? null,
            seg_comportamiento ?? null,
            seg_observaciones ?? null,
            seg_validado ?? 0
        ]
    );

    return resultado.insertId;
};

// Actualizar seguimiento
const actualizarSeguimiento = async (id, datos) => {
    const {
        id_masc,
        id_adopt,
        id_resc,
        seg_hito,
        seg_fecha_programada,
        seg_fecha_reporte,
        seg_estado_hito,
        seg_estado_mascota,
        seg_alimentacion,
        seg_comportamiento,
        seg_observaciones,
        seg_validado
    } = datos;

    const [resultado] = await db.query(
        `UPDATE seguimiento_post_adopcion SET
        id_masc = ?,
        id_adopt = ?,
        id_resc = ?,
        seg_hito = ?,
        seg_fecha_programada = ?,
        seg_fecha_reporte = ?,
        seg_estado_hito = ?,
        seg_estado_mascota = ?,
        seg_alimentacion = ?,
        seg_comportamiento = ?,
        seg_observaciones = ?,
        seg_validado = ?
        WHERE id_seguimiento = ?`,
        [
            id_masc,
            id_adopt,
            id_resc,
            seg_hito,
            seg_fecha_programada,
            seg_fecha_reporte ?? null,
            seg_estado_hito,
            seg_estado_mascota ?? null,
            seg_alimentacion ?? null,
            seg_comportamiento ?? null,
            seg_observaciones ?? null,
            seg_validado,
            id
        ]
    );

    return resultado.affectedRows;
};

// Eliminar seguimiento
const eliminarSeguimiento = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM seguimiento_post_adopcion WHERE id_seguimiento = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerSeguimientos,
    obtenerSeguimientoPorId,
    crearSeguimiento,
    actualizarSeguimiento,
    eliminarSeguimiento
};
