
const db = require('../config/database');

// Obtener todos los cargos
const obtenerCargos = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM cargo ORDER BY id_cargo ASC'
    );
    return resultado;
};

// Obtener cargo por ID
const obtenerCargoPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM cargo WHERE id_cargo = ?',
        [id]
    );
    return resultado[0];
};

// Crear cargo
const crearCargo = async (cargo) => {
    const [resultado] = await db.query(
        'INSERT INTO cargo (cargo_nombre) VALUES (?)',
        [cargo.cargo_nombre]
    );
    return resultado.insertId;
};

// Actualizar cargo
const actualizarCargo = async (id, cargo) => {
    const [resultado] = await db.query(
        'UPDATE cargo SET cargo_nombre = ? WHERE id_cargo = ?',
        [cargo.cargo_nombre, id]
    );
    return resultado.affectedRows;
};

// Eliminar cargo
const eliminarCargo = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM cargo WHERE id_cargo = ?',
        [id]
    );
    return resultado.affectedRows;
};

module.exports = {
    obtenerCargos,
    obtenerCargoPorId,
    crearCargo,
    actualizarCargo,
    eliminarCargo
};
