
const db = require('../config/database');

// Listar todos los aportes en especie
const obtenerAportesEspecie = (callback) => {
    const sql = `
        SELECT
            ae.id_aporte_esp,
            ae.id_don,
            ae.id_prod,
            d.don_fecha,
            p.prod_nombre,
            p.prod_descripcion,
            p.prod_tipo,
            p.prod_es_insumo_medico,
            p.prod_unidad_medida,
            p.prod_cantidad_recibida,
            p.prod_unidades
        FROM aporte_especie ae
        INNER JOIN donacion d ON ae.id_don = d.id_don
        INNER JOIN producto p ON ae.id_prod = p.id_prod
    `;

    db.query(sql, callback);
};

// Buscar un aporte en especie por ID
const obtenerAporteEspeciePorId = (id, callback) => {
    const sql = `
        SELECT
            ae.id_aporte_esp,
            ae.id_don,
            ae.id_prod,
            d.don_fecha,
            p.prod_nombre,
            p.prod_descripcion,
            p.prod_tipo,
            p.prod_es_insumo_medico,
            p.prod_unidad_medida,
            p.prod_cantidad_recibida,
            p.prod_unidades
        FROM aporte_especie ae
        INNER JOIN donacion d ON ae.id_don = d.id_don
        INNER JOIN producto p ON ae.id_prod = p.id_prod
        WHERE ae.id_aporte_esp = ?
    `;

    db.query(sql, [id], callback);
};

// Registrar un aporte en especie
const registrarAporteEspecie = (datos, callback) => {
    const sql = `
        INSERT INTO aporte_especie (
            id_don,
            id_prod
        )
        VALUES (?, ?)
    `;

    db.query(sql, [
        datos.id_don,
        datos.id_prod
    ], callback);
};

// Actualizar un aporte en especie
const actualizarAporteEspecie = (id, datos, callback) => {
    const sql = `
        UPDATE aporte_especie
        SET id_don = ?,
            id_prod = ?
        WHERE id_aporte_esp = ?
    `;

    db.query(sql, [
        datos.id_don,
        datos.id_prod,
        id
    ], callback);
};

// Eliminar un aporte en especie
const eliminarAporteEspecie = (id, callback) => {
    const sql = `
        DELETE FROM aporte_especie
        WHERE id_aporte_esp = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    obtenerAportesEspecie,
    obtenerAporteEspeciePorId,
    registrarAporteEspecie,
    actualizarAporteEspecie,
    eliminarAporteEspecie
};
