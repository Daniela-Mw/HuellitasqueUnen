
const db = require('../config/database');

// Listar todas las donaciones con sus detalles
const obtenerDonaciones = async () => {
    const sql = `
        SELECT
            d.id_don,
            d.id_adopt,
            d.id_usr,
            d.id_resc,
            d.id_masc,
            d.don_fecha,

            -- Datos del adoptante
            CONCAT_WS(' ',
                pa.pers_primer_nombre,
                NULLIF(pa.pers_segundo_nombre, ''),
                pa.pers_primer_apellido,
                NULLIF(pa.pers_segundo_apellido, '')
            ) AS adoptante_nombre,

            pa.pers_correo AS adoptante_correo,

            -- Datos del usuario registrado
            CONCAT_WS(' ',
                pu.pers_primer_nombre,
                NULLIF(pu.pers_segundo_nombre, ''),
                pu.pers_primer_apellido,
                NULLIF(pu.pers_segundo_apellido, '')
            ) AS usuario_nombre,

            pu.pers_correo AS usuario_correo,

            -- Datos del rescatista
            CONCAT_WS(' ',
                pr.pers_primer_nombre,
                NULLIF(pr.pers_segundo_nombre, ''),
                pr.pers_primer_apellido,
                NULLIF(pr.pers_segundo_apellido, '')
            ) AS rescatista_nombre,

            -- Datos de la mascota
            m.masc_nombre,
            m.masc_fotografia,

            -- Datos del aporte económico
            ae.id_aporte_eco,
            ae.apt_eco_medio,
            t.transf_fecha,
            t.transf_monto,

            -- Datos del aporte en especie
            aes.id_aporte_esp,
            aes.id_prod,
            prod.prod_nombre,
            prod.prod_descripcion,
            prod.prod_tipo,
            prod.prod_es_insumo_medico,
            prod.prod_unidad_medida,
            prod.prod_cantidad_recibida,
            prod.prod_unidades

        FROM donacion d

        LEFT JOIN adoptante a
            ON d.id_adopt = a.id_adopt

        LEFT JOIN persona pa
            ON a.id_pers = pa.id_pers

        LEFT JOIN usuario u
            ON d.id_usr = u.id_usr

        LEFT JOIN persona pu
            ON u.id_pers = pu.id_pers

        LEFT JOIN rescatista r
            ON d.id_resc = r.id_resc

        LEFT JOIN persona pr
            ON r.id_pers = pr.id_pers

        LEFT JOIN mascota m
            ON d.id_masc = m.id_masc

        LEFT JOIN aporte_economico ae
            ON d.id_don = ae.id_don

        LEFT JOIN transferencia t
            ON ae.id_transf = t.id_transf

        LEFT JOIN aporte_especie aes
            ON d.id_don = aes.id_don

        LEFT JOIN producto prod
            ON aes.id_prod = prod.id_prod

        ORDER BY d.id_don DESC
    `;

    const [resultado] = await db.query(sql);
    return resultado;
};

// Buscar una donación por ID
const obtenerDonacionPorId = async (id) => {
    const sql = `
        SELECT *
        FROM donacion
        WHERE id_don = ?
    `;

    const [resultado] = await db.query(sql, [id]);
    return resultado[0];
};

// Registrar una donación
const registrarDonacion = async (datos) => {
    const sql = `
        INSERT INTO donacion (
            id_adopt,
            id_usr,
            id_resc,
            id_masc
        )
        VALUES (?, ?, ?, ?)
    `;

    const [resultado] = await db.query(sql, [
        datos.id_adopt ?? null,
        datos.id_usr ?? null,
        datos.id_resc ?? null,
        datos.id_masc ?? null
    ]);

    return resultado.insertId;
};

// Actualizar una donación
const actualizarDonacion = async (id, datos) => {
    const sql = `
        UPDATE donacion
        SET id_adopt = ?,
            id_usr = ?,
            id_resc = ?,
            id_masc = ?
        WHERE id_don = ?
    `;

    const [resultado] = await db.query(sql, [
        datos.id_adopt ?? null,
        datos.id_usr ?? null,
        datos.id_resc ?? null,
        datos.id_masc ?? null,
        id
    ]);

    return resultado.affectedRows;
};

// Eliminar una donación
const eliminarDonacion = async (id) => {
    const sql = `
        DELETE FROM donacion
        WHERE id_don = ?
    `;

    const [resultado] = await db.query(sql, [id]);
    return resultado.affectedRows;
};

module.exports = {
    obtenerDonaciones,
    obtenerDonacionPorId,
    registrarDonacion,
    actualizarDonacion,
    eliminarDonacion
};
