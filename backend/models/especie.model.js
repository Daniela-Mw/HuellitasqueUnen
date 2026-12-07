
const db = require('../config/database');

// Obtener todas las especies
const obtenerEspecies = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM especie_mascota ORDER BY id_tipo ASC'
    );
    return resultado;
};

// Obtener una especie por ID
const obtenerEspeciePorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM especie_mascota WHERE id_tipo = ?',
        [id]
    );
    return resultado[0];
};

// Crear una especie
const crearEspecie = async (especie) => {
    const { especie_masc } = especie;

    const [resultado] = await db.query(
        'INSERT INTO especie_mascota (especie_masc) VALUES (?)',
        [especie_masc]
    );

    return resultado.insertId;
};

// Actualizar una especie
const actualizarEspecie = async (id, especie) => {
    const { especie_masc } = especie;

    const [resultado] = await db.query(
        'UPDATE especie_mascota SET especie_masc = ? WHERE id_tipo = ?',
        [especie_masc, id]
    );

    return resultado.affectedRows;
};

// Eliminar una especie
const eliminarEspecie = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM especie_mascota WHERE id_tipo = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerEspecies,
    obtenerEspeciePorId,
    crearEspecie,
    actualizarEspecie,
    eliminarEspecie
};
