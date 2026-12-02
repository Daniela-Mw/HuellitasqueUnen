
const db = require('../config/database');

// Listar todas las donaciones
const obtenerDonaciones = (callback) => {
    const sql = `
        SELECT
            id_don,
            id_adopt,
            id_usr,
            id_resc,
            id_masc,
            don_fecha
        FROM donacion
    `;

    db.query(sql, callback);
};

// Buscar una donación por ID
const obtenerDonacionPorId = (id, callback) => {
    const sql = `
        SELECT
            id_don,
            id_adopt,
            id_usr,
            id_resc,
            id_masc,
            don_fecha
        FROM donacion
        WHERE id_don = ?
    `;

    db.query(sql, [id], callback);
};

// Registrar una donación
const registrarDonacion = (datos, callback) => {
    const sql = `
        INSERT INTO donacion (
            id_adopt,
            id_usr,
            id_resc,
            id_masc
        )
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [
        datos.id_adopt ?? null,
        datos.id_usr ?? null,
        datos.id_resc ?? null,
        datos.id_masc ?? null
    ], callback);
};

// Actualizar una donación
const actualizarDonacion = (id, datos, callback) => {
    const sql = `
        UPDATE donacion
        SET id_adopt = ?,
            id_usr = ?,
            id_resc = ?,
            id_masc = ?
        WHERE id_don = ?
    `;

    db.query(sql, [
        datos.id_adopt,
        datos.id_usr,
        datos.id_resc,
        datos.id_masc,
        id
    ], callback);
};

// Eliminar una donación
const eliminarDonacion = (id, callback) => {
    const sql = `
        DELETE FROM donacion
        WHERE id_don = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    obtenerDonaciones,
    obtenerDonacionPorId,
    registrarDonacion,
    actualizarDonacion,
    eliminarDonacion
};
