
const db = require('../config/database');

// Listar solicitudes con información del adoptante y la mascota
const obtenerSolicitudes = async () => {
    const sql = `
        SELECT
            s.id_soli,
            s.id_adopt,
            s.id_masc,
            s.soli_estado,
            s.soli_fecha,

            CONCAT_WS(' ',
                p.pers_primer_nombre,
                NULLIF(p.pers_segundo_nombre, ''),
                p.pers_primer_apellido,
                NULLIF(p.pers_segundo_apellido, '')
            ) AS adopt_nombre_completo,

            p.pers_correo AS adopt_correo,
            p.pers_telefono AS adopt_telefono,

            m.masc_nombre,
            m.masc_fotografia,
            m.masc_estado_adop,

            r.raza_nombre,
            e.especie_masc

        FROM solicitud_adopcion s

        INNER JOIN adoptante a
            ON s.id_adopt = a.id_adopt

        INNER JOIN persona p
            ON a.id_pers = p.id_pers

        INNER JOIN mascota m
            ON s.id_masc = m.id_masc

        INNER JOIN raza r
            ON m.id_raza = r.id_raza

        INNER JOIN especie_mascota e
            ON r.id_tipo = e.id_tipo

        ORDER BY s.id_soli DESC
    `;

    const [resultado] = await db.query(sql);
    return resultado;
};

// Buscar solicitud por ID
const obtenerSolicitudPorId = async (id) => {
    const sql = `
        SELECT
            s.id_soli,
            s.id_adopt,
            s.id_masc,
            s.soli_estado,
            s.soli_fecha,

            CONCAT_WS(' ',
                p.pers_primer_nombre,
                NULLIF(p.pers_segundo_nombre, ''),
                p.pers_primer_apellido,
                NULLIF(p.pers_segundo_apellido, '')
            ) AS adopt_nombre_completo,

            p.pers_correo AS adopt_correo,
            p.pers_telefono AS adopt_telefono,

            m.masc_nombre,
            m.masc_fotografia,
            m.masc_estado_adop,

            r.raza_nombre,
            e.especie_masc

        FROM solicitud_adopcion s

        INNER JOIN adoptante a
            ON s.id_adopt = a.id_adopt

        INNER JOIN persona p
            ON a.id_pers = p.id_pers

        INNER JOIN mascota m
            ON s.id_masc = m.id_masc

        INNER JOIN raza r
            ON m.id_raza = r.id_raza

        INNER JOIN especie_mascota e
            ON r.id_tipo = e.id_tipo

        WHERE s.id_soli = ?
    `;

    const [resultado] = await db.query(sql, [id]);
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

    const sql = `
        INSERT INTO solicitud_adopcion
        (id_adopt, id_masc, soli_estado, soli_fecha)
        VALUES (?, ?, ?, ?)
    `;

    const [resultado] = await db.query(sql, [
        id_adopt,
        id_masc,
        soli_estado ?? 'Pendiente',
        soli_fecha ?? null
    ]);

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

    const sql = `
        UPDATE solicitud_adopcion SET
            id_adopt = ?,
            id_masc = ?,
            soli_estado = ?,
            soli_fecha = ?
        WHERE id_soli = ?
    `;

    const [resultado] = await db.query(sql, [
        id_adopt,
        id_masc,
        soli_estado,
        soli_fecha,
        id
    ]);

    return resultado.affectedRows;
};

// Eliminar solicitud
const eliminarSolicitud = async (id) => {
    const sql = `
        DELETE FROM solicitud_adopcion
        WHERE id_soli = ?
    `;

    const [resultado] = await db.query(sql, [id]);
    return resultado.affectedRows;
};

module.exports = {
    obtenerSolicitudes,
    obtenerSolicitudPorId,
    crearSolicitud,
    actualizarSolicitud,
    eliminarSolicitud
};
