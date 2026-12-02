
const db = require('../config/database');

// Listar todas las mascotas
const obtenerMascotas = (callback) => {
    const sql = `
        SELECT
            m.*,
            r.id_tipo,
            r.raza_nombre
        FROM mascota m
        INNER JOIN raza r ON m.id_raza = r.id_raza
    `;

    db.query(sql, callback);
};

// Buscar una mascota por ID
const obtenerMascotaPorId = (id, callback) => {
    const sql = `
        SELECT
            m.*,
            r.id_tipo,
            r.raza_nombre
        FROM mascota m
        INNER JOIN raza r ON m.id_raza = r.id_raza
        WHERE m.id_masc = ?
    `;

    db.query(sql, [id], callback);
};

// Registrar una mascota
const registrarMascota = (datos, callback) => {
    const sql = `
        INSERT INTO mascota (
            masc_nombre,
            masc_genero,
            masc_valor_edad,
            masc_unidad_edad,
            masc_estado_salud,
            masc_tamano,
            masc_esterilizado,
            masc_estado_adop,
            masc_fecha_adopcion,
            masc_descripcion,
            id_raza,
            masc_raza_otra,
            id_resc,
            id_adopt,
            masc_fotografia
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const valores = [
        datos.masc_nombre,
        datos.masc_genero,
        datos.masc_valor_edad,
        datos.masc_unidad_edad,
        datos.masc_estado_salud,
        datos.masc_tamano,
        datos.masc_esterilizado,
        datos.masc_estado_adop,
        datos.masc_fecha_adopcion,
        datos.masc_descripcion,
        datos.id_raza,
        datos.masc_raza_otra,
        datos.id_resc,
        datos.id_adopt,
        datos.masc_fotografia
    ];

    db.query(sql, valores, callback);
};

// Actualizar una mascota
const actualizarMascota = (id, datos, callback) => {
    const sql = `
        UPDATE mascota
        SET masc_nombre = ?,
            masc_genero = ?,
            masc_valor_edad = ?,
            masc_unidad_edad = ?,
            masc_estado_salud = ?,
            masc_tamano = ?,
            masc_esterilizado = ?,
            masc_estado_adop = ?,
            masc_fecha_adopcion = ?,
            masc_descripcion = ?,
            id_raza = ?,
            masc_raza_otra = ?,
            id_resc = ?,
            id_adopt = ?,
            masc_fotografia = ?
        WHERE id_masc = ?
    `;

    const valores = [
        datos.masc_nombre,
        datos.masc_genero,
        datos.masc_valor_edad,
        datos.masc_unidad_edad,
        datos.masc_estado_salud,
        datos.masc_tamano,
        datos.masc_esterilizado,
        datos.masc_estado_adop,
        datos.masc_fecha_adopcion,
        datos.masc_descripcion,
        datos.id_raza,
        datos.masc_raza_otra,
        datos.id_resc,
        datos.id_adopt,
        datos.masc_fotografia,
        id
    ];

    db.query(sql, valores, callback);
};

// Eliminar una mascota
const eliminarMascota = (id, callback) => {
    const sql = `
        DELETE FROM mascota
        WHERE id_masc = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    obtenerMascotas,
    obtenerMascotaPorId,
    registrarMascota,
    actualizarMascota,
    eliminarMascota
};
// actualizado