
const db = require('../config/database')

// Listar todos los adoptantes
const obtenerAdoptantes = async () => {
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
    `

    const [resultado] = await db.query(sql)
    return resultado
}

// Buscar adoptante por ID
const obtenerAdoptantePorId = async (id) => {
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
    `

    const [resultado] = await db.query(sql, [id])
    return resultado[0]
}

// Registrar adoptante
const registrarAdoptante = async (datos) => {
    const sql = `
        INSERT INTO adoptante (
            id_pers,
            adopt_estrato,
            adopt_tipo_vivienda,
            adopt_experiencia_mascotas
        )
        VALUES (?, ?, ?, ?)
    `

    const [resultado] = await db.query(sql, [
        datos.id_pers,
        datos.adopt_estrato,
        datos.adopt_tipo_vivienda,
        datos.adopt_experiencia_mascotas
    ])

    return resultado
}

// Actualizar adoptante
const actualizarAdoptante = async (id, datos) => {
    const sql = `
        UPDATE adoptante
        SET adopt_estrato = ?,
            adopt_tipo_vivienda = ?,
            adopt_experiencia_mascotas = ?
        WHERE id_adopt = ?
    `

    const [resultado] = await db.query(sql, [
        datos.adopt_estrato,
        datos.adopt_tipo_vivienda,
        datos.adopt_experiencia_mascotas,
        id
    ])

    return resultado
}

// Eliminar adoptante
const eliminarAdoptante = async (id) => {
    const sql = `
        DELETE FROM adoptante
        WHERE id_adopt = ?
    `

    const [resultado] = await db.query(sql, [id])
    return resultado
}

module.exports = {
    obtenerAdoptantes,
    obtenerAdoptantePorId,
    registrarAdoptante,
    actualizarAdoptante,
    eliminarAdoptante
}
