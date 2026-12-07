
const db = require('../config/database');

// Listar todas las cuentas de ahorros
const obtenerCuentas = (callback) => {
    const sql = `
        SELECT
            id_cta,
            cta_entidad_bancaria,
            cta_numero,
            cta_nom_propietario
        FROM cuenta_ahorros
    `;

    db.query(sql, callback);
};

// Buscar una cuenta por ID
const obtenerCuentaPorId = (id, callback) => {
    const sql = `
        SELECT
            id_cta,
            cta_entidad_bancaria,
            cta_numero,
            cta_nom_propietario
        FROM cuenta_ahorros
        WHERE id_cta = ?
    `;

    db.query(sql, [id], callback);
};

// Registrar una cuenta
const registrarCuenta = (datos, callback) => {
    const sql = `
        INSERT INTO cuenta_ahorros (
            cta_entidad_bancaria,
            cta_numero,
            cta_nom_propietario
        )
        VALUES (?, ?, ?)
    `;

    db.query(sql, [
        datos.cta_entidad_bancaria,
        datos.cta_numero,
        datos.cta_nom_propietario
    ], callback);
};

// Actualizar una cuenta
const actualizarCuenta = (id, datos, callback) => {
    const sql = `
        UPDATE cuenta_ahorros
        SET cta_entidad_bancaria = ?,
            cta_numero = ?,
            cta_nom_propietario = ?
        WHERE id_cta = ?
    `;

    db.query(sql, [
        datos.cta_entidad_bancaria,
        datos.cta_numero,
        datos.cta_nom_propietario,
        id
    ], callback);
};

// Eliminar una cuenta
const eliminarCuenta = (id, callback) => {
    const sql = `
        DELETE FROM cuenta_ahorros
        WHERE id_cta = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    obtenerCuentas,
    obtenerCuentaPorId,
    registrarCuenta,
    actualizarCuenta,
    eliminarCuenta
};
