
const db = require('../config/database');

// Obtener todos los rescatistas
const obtenerRescatistas = async () => {
    const [resultado] = await db.query(`
        SELECT
            r.id_resc,
            r.id_pers,
            r.resc_zona,
            r.resc_disponibilidad,
            r.resc_especialidad,
            p.pers_primer_nombre,
            p.pers_segundo_nombre,
            p.pers_primer_apellido,
            p.pers_segundo_apellido,
            p.pers_documento,
            p.pers_correo,
            p.pers_telefono
        FROM rescatista r
        INNER JOIN persona p ON r.id_pers = p.id_pers
        ORDER BY r.id_resc ASC
    `);

    return resultado;
};

// Obtener rescatista por ID
const obtenerRescatistaPorId = async (id) => {
    const [resultado] = await db.query(`
        SELECT
            r.id_resc,
            r.id_pers,
            r.resc_zona,
            r.resc_disponibilidad,
            r.resc_especialidad,
            p.pers_primer_nombre,
            p.pers_segundo_nombre,
            p.pers_primer_apellido,
            p.pers_segundo_apellido,
            p.pers_documento,
            p.pers_correo,
            p.pers_telefono
        FROM rescatista r
        INNER JOIN persona p ON r.id_pers = p.id_pers
        WHERE r.id_resc = ?
    `, [id]);

    return resultado[0];
};

// Crear rescatista
const crearRescatista = async (rescatista) => {
    const {
        id_pers,
        resc_zona,
        resc_disponibilidad,
        resc_especialidad
    } = rescatista;

    const [resultado] = await db.query(`
        INSERT INTO rescatista (
            id_pers,
            resc_zona,
            resc_disponibilidad,
            resc_especialidad
        )
        VALUES (?, ?, ?, ?)
    `, [
        id_pers,
        resc_zona ?? null,
        resc_disponibilidad ?? 'Disponible',
        resc_especialidad ?? null
    ]);

    return resultado.insertId;
};

// Actualizar rescatista
const actualizarRescatista = async (id, rescatista) => {
    const {
        id_pers,
        resc_zona,
        resc_disponibilidad,
        resc_especialidad
    } = rescatista;

    const [resultado] = await db.query(`
        UPDATE rescatista
        SET
            id_pers = ?,
            resc_zona = ?,
            resc_disponibilidad = ?,
            resc_especialidad = ?
        WHERE id_resc = ?
    `, [
        id_pers,
        resc_zona ?? null,
        resc_disponibilidad,
        resc_especialidad ?? null,
        id
    ]);

    return resultado.affectedRows;
};

// Eliminar rescatista
const eliminarRescatista = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM rescatista WHERE id_resc = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerRescatistas,
    obtenerRescatistaPorId,
    crearRescatista,
    actualizarRescatista,
    eliminarRescatista
};
