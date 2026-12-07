
const db = require('../config/database');

// Obtener todos los roles
const obtenerRoles = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM rol ORDER BY id_rol ASC'
    );
    return resultado;
};

// Obtener rol por ID
const obtenerRolPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM rol WHERE id_rol = ?',
        [id]
    );
    return resultado[0];
};

// Crear rol
const crearRol = async (datos) => {
    const [resultado] = await db.query(
        'INSERT INTO rol (rol_nombre) VALUES (?)',
        [datos.rol_nombre]
    );

    return resultado.insertId;
};

// Actualizar rol
const actualizarRol = async (id, datos) => {
    const [resultado] = await db.query(
        'UPDATE rol SET rol_nombre = ? WHERE id_rol = ?',
        [datos.rol_nombre, id]
    );

    return resultado.affectedRows;
};

// Eliminar rol
const eliminarRol = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM rol WHERE id_rol = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerRoles,
    obtenerRolPorId,
    crearRol,
    actualizarRol,
    eliminarRol
};
