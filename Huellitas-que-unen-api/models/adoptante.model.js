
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

    db.query(sql)
        .then(([resultados]) => {
            callback(null, resultados);
        })
        .catch((error) => {
            callback(error, null);
        });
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

    db.query(sql, [id])
        .then(([resultados]) => {
            callback(null, resultados);
        })
        .catch((error) => {
            callback(error, null);
        });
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

    const valores = [
        datos.id_pers,
        datos.adopt_estrato,
        datos.adopt_tipo_vivienda,
        datos.adopt_experiencia_mascotas
    ];

    db.query(sql, valores)
        .then(([resultado]) => {
            callback(null, resultado);
        })
        .catch((error) => {
            callback(error, null);
        });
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

    const valores = [
        datos.adopt_estrato,
        datos.adopt_tipo_vivienda,
        datos.adopt_experiencia_mascotas,
        id
    ];

    db.query(sql, valores)
        .then(([resultado]) => {
            callback(null, resultado);
        })
        .catch((error) => {
            callback(error, null);
        });
};

// Eliminar adoptante
const eliminarAdoptante = (id, callback) => {
    const sql = `
        DELETE FROM adoptante
        WHERE id_adopt = ?
    `;

    db.query(sql, [id])
        .then(([resultado]) => {
            callback(null, resultado);
        })
        .catch((error) => {
            callback(error, null);
        });
};

module.exports = {
    obtenerAdoptantes,
    obtenerAdoptantePorId,
    registrarAdoptante,
    actualizarAdoptante,
    eliminarAdoptante
};
