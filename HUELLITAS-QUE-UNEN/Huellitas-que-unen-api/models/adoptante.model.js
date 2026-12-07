
const db = require('../config/database');

// Listar todos los adoptantes
const obtenerAdoptantes = (callback) => {
    const sql = `
        SELECT
            a.id_adopt,
            a.id_pers,
            p.pers_primer_nombre,
            p.pers_segundo_nombre,
            p.pers_primer_apellido,
            p.pers_segundo_apellido,
            p.pers_correo,
            a.adopt_estrato,
            a.adopt_tipo_vivienda,
            a.adopt_experiencia_mascotas
        FROM adoptante a
        INNER JOIN persona p ON a.id_pers = p.id_pers
    `;

    db.query(sql, callback);
};

// Buscar adoptante por ID
const obtenerAdoptantePorId = (id, callback) => {
    const sql = `
        SELECT
            a.id_adopt,
            a.id_pers,
            p.pers_primer_nombre,
            p.pers_segundo_nombre,
            p.pers_primer_apellido,
            p.pers_segundo_apellido,
            p.pers_correo,
            a.adopt_estrato,
            a.adopt_tipo_vivienda,
            a.adopt_experiencia_mascotas
        FROM adoptante a
        INNER JOIN persona p ON a.id_pers = p.id_pers
        WHERE a.id_adopt = ?
    `;

    db.query(sql, [id], callback);
};

// Registrar adoptante
const registrarAdoptante = (datos, callback) => {
    const sql = `
        INSERT INTO adoptante (
            id_pers,
            adopt_estrato,
            adopt_tipo_vivienda,
            adopt_experiencia_mascotas
        )
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [
        datos.id_pers,
        datos.adopt_estrato,
        datos.adopt_tipo_vivienda,
        datos.adopt_experiencia_mascotas
    ], callback);
};

// Actualizar adoptante
const actualizarAdoptante = (id, datos, callback) => {
    const sql = `
        UPDATE adoptante
        SET adopt_estrato = ?,
            adopt_tipo_vivienda = ?,
            adopt_experiencia_mascotas = ?
        WHERE id_adopt = ?
    `;

    db.query(sql, [
        datos.adopt_estrato,
        datos.adopt_tipo_vivienda,
        datos.adopt_experiencia_mascotas,
        id
    ], callback);
};

// Eliminar adoptante
const eliminarAdoptante = (id, callback) => {
    const sql = `
        DELETE FROM adoptante
        WHERE id_adopt = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    obtenerAdoptantes,
    obtenerAdoptantePorId,
    registrarAdoptante,
    actualizarAdoptante,
    eliminarAdoptante
};
