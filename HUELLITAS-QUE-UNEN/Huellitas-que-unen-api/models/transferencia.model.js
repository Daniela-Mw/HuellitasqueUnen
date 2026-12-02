
const db = require('../config/database');

// Listar todas las transferencias
const obtenerTransferencias = (callback) => {
    const sql = `
        SELECT
            t.id_transf,
            t.id_cta,
            t.transf_fecha,
            t.transf_monto,
            c.cta_entidad_bancaria,
            c.cta_numero,
            c.cta_nom_propietario
        FROM transferencia t
        INNER JOIN cuenta_ahorros c ON t.id_cta = c.id_cta
    `;

    db.query(sql, callback);
};

// Buscar una transferencia por ID
const obtenerTransferenciaPorId = (id, callback) => {
    const sql = `
        SELECT
            t.id_transf,
            t.id_cta,
            t.transf_fecha,
            t.transf_monto,
            c.cta_entidad_bancaria,
            c.cta_numero,
            c.cta_nom_propietario
        FROM transferencia t
        INNER JOIN cuenta_ahorros c ON t.id_cta = c.id_cta
        WHERE t.id_transf = ?
    `;

    db.query(sql, [id], callback);
};

// Registrar una transferencia
const registrarTransferencia = (datos, callback) => {
    let sql;
    let valores;

    if (datos.transf_fecha) {
        sql = `
            INSERT INTO transferencia (
                id_cta,
                transf_fecha,
                transf_monto
            )
            VALUES (?, ?, ?)
        `;

        valores = [
            datos.id_cta,
            datos.transf_fecha,
            datos.transf_monto
        ];
    } else {
        sql = `
            INSERT INTO transferencia (
                id_cta,
                transf_monto
            )
            VALUES (?, ?)
        `;

        valores = [
            datos.id_cta,
            datos.transf_monto
        ];
    }

    db.query(sql, valores, callback);
};

// Actualizar una transferencia
const actualizarTransferencia = (id, datos, callback) => {
    const sql = `
        UPDATE transferencia
        SET id_cta = ?,
            transf_fecha = COALESCE(?, transf_fecha),
            transf_monto = ?
        WHERE id_transf = ?
    `;

    db.query(sql, [
        datos.id_cta,
        datos.transf_fecha || null,
        datos.transf_monto,
        id
    ], callback);
};

// Eliminar una transferencia
const eliminarTransferencia = (id, callback) => {
    const sql = `
        DELETE FROM transferencia
        WHERE id_transf = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    obtenerTransferencias,
    obtenerTransferenciaPorId,
    registrarTransferencia,
    actualizarTransferencia,
    eliminarTransferencia
};
