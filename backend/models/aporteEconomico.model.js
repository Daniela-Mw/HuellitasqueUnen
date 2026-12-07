
const db = require('../config/database');

// Listar todos los aportes económicos
const obtenerAportesEconomicos = (callback) => {
    const sql = `
        SELECT
            ae.id_aporte_eco,
            ae.id_don,
            ae.id_transf,
            ae.apt_eco_medio,
            d.don_fecha,
            t.transf_fecha,
            t.transf_monto
        FROM aporte_economico ae
        INNER JOIN donacion d ON ae.id_don = d.id_don
        INNER JOIN transferencia t ON ae.id_transf = t.id_transf
    `;

    db.query(sql, callback);
};

// Buscar un aporte económico por ID
const obtenerAporteEconomicoPorId = (id, callback) => {
    const sql = `
        SELECT
            ae.id_aporte_eco,
            ae.id_don,
            ae.id_transf,
            ae.apt_eco_medio,
            d.don_fecha,
            t.transf_fecha,
            t.transf_monto
        FROM aporte_economico ae
        INNER JOIN donacion d ON ae.id_don = d.id_don
        INNER JOIN transferencia t ON ae.id_transf = t.id_transf
        WHERE ae.id_aporte_eco = ?
    `;

    db.query(sql, [id], callback);
};

// Registrar un aporte económico
const registrarAporteEconomico = (datos, callback) => {
    const sql = `
        INSERT INTO aporte_economico (
            id_don,
            id_transf,
            apt_eco_medio
        )
        VALUES (?, ?, ?)
    `;

    db.query(sql, [
        datos.id_don,
        datos.id_transf,
        datos.apt_eco_medio
    ], callback);
};

// Actualizar un aporte económico
const actualizarAporteEconomico = (id, datos, callback) => {
    const sql = `
        UPDATE aporte_economico
        SET id_don = ?,
            id_transf = ?,
            apt_eco_medio = ?
        WHERE id_aporte_eco = ?
    `;

    db.query(sql, [
        datos.id_don,
        datos.id_transf,
        datos.apt_eco_medio,
        id
    ], callback);
};

// Eliminar un aporte económico
const eliminarAporteEconomico = (id, callback) => {
    const sql = `
        DELETE FROM aporte_economico
        WHERE id_aporte_eco = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    obtenerAportesEconomicos,
    obtenerAporteEconomicoPorId,
    registrarAporteEconomico,
    actualizarAporteEconomico,
    eliminarAporteEconomico
};
