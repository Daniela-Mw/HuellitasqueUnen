
const db = require('../config/database');

// Obtener todos los empleados
const obtenerEmpleados = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM empleado ORDER BY id_emp ASC'
    );

    return resultado;
};

// Obtener empleado por ID
const obtenerEmpleadoPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM empleado WHERE id_emp = ?',
        [id]
    );

    return resultado[0];
};

// Crear empleado
const crearEmpleado = async (empleado) => {
    const { id_pers, id_cargo } = empleado;

    const [resultado] = await db.query(
        'INSERT INTO empleado (id_pers, id_cargo) VALUES (?, ?)',
        [id_pers, id_cargo]
    );

    return resultado.insertId;
};

// Actualizar empleado
const actualizarEmpleado = async (id, empleado) => {
    const { id_pers, id_cargo } = empleado;

    const [resultado] = await db.query(
        `UPDATE empleado
         SET id_pers = ?, id_cargo = ?
         WHERE id_emp = ?`,
        [id_pers, id_cargo, id]
    );

    return resultado.affectedRows;
};

// Eliminar empleado
const eliminarEmpleado = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM empleado WHERE id_emp = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerEmpleados,
    obtenerEmpleadoPorId,
    crearEmpleado,
    actualizarEmpleado,
    eliminarEmpleado
};
