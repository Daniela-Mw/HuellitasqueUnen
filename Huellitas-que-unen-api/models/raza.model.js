
const db = require('../config/database');

// Obtener todas las razas
const obtenerRazas = async () => {
    const [resultado] = await db.query(`
        SELECT r.*, e.especie_masc
        FROM raza r
        INNER JOIN especie_mascota e ON r.id_tipo = e.id_tipo
        ORDER BY r.id_raza ASC
    `);

    return resultado;
};

// Obtener raza por ID
const obtenerRazaPorId = async (id) => {
    const [resultado] = await db.query(`
        SELECT r.*, e.especie_masc
        FROM raza r
        INNER JOIN especie_mascota e ON r.id_tipo = e.id_tipo
        WHERE r.id_raza = ?
    `, [id]);

    return resultado[0];
};

// Crear raza
const crearRaza = async (raza) => {
    const { raza_nombre, id_tipo, raza_es_otra } = raza;

    const [resultado] = await db.query(
        `INSERT INTO raza (raza_nombre, id_tipo, raza_es_otra)
         VALUES (?, ?, ?)`,
        [raza_nombre, id_tipo, raza_es_otra ?? 0]
    );

    return resultado.insertId;
};

// Actualizar raza
const actualizarRaza = async (id, raza) => {
    const { raza_nombre, id_tipo, raza_es_otra } = raza;

    const [resultado] = await db.query(
        `UPDATE raza
         SET raza_nombre = ?, id_tipo = ?, raza_es_otra = ?
         WHERE id_raza = ?`,
        [raza_nombre, id_tipo, raza_es_otra ?? 0, id]
    );

    return resultado.affectedRows;
};

// Eliminar raza
const eliminarRaza = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM raza WHERE id_raza = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerRazas,
    obtenerRazaPorId,
    crearRaza,
    actualizarRaza,
    eliminarRaza
};
