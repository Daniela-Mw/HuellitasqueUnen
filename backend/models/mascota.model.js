
const db = require('../config/database');

// Consultar todas las mascotas
const obtenerMascotas = async () => {
    const sql = `
        SELECT
            mascota.*,
            raza.raza_nombre,
            especie_mascota.id_tipo,
            especie_mascota.especie_masc,
            CONCAT_WS(' ',
                p.pers_primer_nombre,
                NULLIF(p.pers_segundo_nombre, ''),
                p.pers_primer_apellido,
                NULLIF(p.pers_segundo_apellido, '')
            ) AS resc_nombre_completo,
            p.pers_telefono AS resc_telefono,
            r.resc_zona
        FROM mascota
        INNER JOIN raza
            ON mascota.id_raza = raza.id_raza
        INNER JOIN especie_mascota
            ON raza.id_tipo = especie_mascota.id_tipo
        INNER JOIN rescatista r
            ON mascota.id_resc = r.id_resc
        INNER JOIN persona p
            ON r.id_pers = p.id_pers
    `;

    const [resultado] = await db.query(sql);
    return resultado;
};

// Consultar una mascota por su ID
const obtenerMascotaPorId = async (id) => {
    const sql = `
        SELECT
            mascota.*,
            raza.raza_nombre,
            especie_mascota.id_tipo,
            especie_mascota.especie_masc,
            CONCAT_WS(' ',
                p.pers_primer_nombre,
                NULLIF(p.pers_segundo_nombre, ''),
                p.pers_primer_apellido,
                NULLIF(p.pers_segundo_apellido, '')
            ) AS resc_nombre_completo,
            p.pers_telefono AS resc_telefono,
            r.resc_zona
        FROM mascota
        INNER JOIN raza
            ON mascota.id_raza = raza.id_raza
        INNER JOIN especie_mascota
            ON raza.id_tipo = especie_mascota.id_tipo
        INNER JOIN rescatista r
            ON mascota.id_resc = r.id_resc
        INNER JOIN persona p
            ON r.id_pers = p.id_pers
        WHERE mascota.id_masc = ?
    `;

    const [resultado] = await db.query(sql, [id]);
    return resultado[0];
};

// Registrar una mascota
const registrarMascota = async (datos) => {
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
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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

    const [resultado] = await db.query(sql, valores);
    return resultado;
};

// Actualizar una mascota
const actualizarMascota = async (id, datos) => {
    const sql = `
        UPDATE mascota SET
            masc_nombre = ?,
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

    const [resultado] = await db.query(sql, valores);
    return resultado;
};

// Eliminar una mascota
const eliminarMascota = async (id) => {
    const sql = `
        DELETE FROM mascota
        WHERE id_masc = ?
    `;

    const [resultado] = await db.query(sql, [id]);
    return resultado;
};

module.exports = {
    obtenerMascotas,
    obtenerMascotaPorId,
    registrarMascota,
    actualizarMascota,
    eliminarMascota
};
