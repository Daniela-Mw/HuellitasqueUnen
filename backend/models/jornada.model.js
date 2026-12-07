
const db = require('../config/database');

// Obtener todas las jornadas
const obtenerJornadas = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM jornada ORDER BY id_jor ASC'
    );
    return resultado;
};

// Obtener jornada por ID
const obtenerJornadaPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM jornada WHERE id_jor = ?',
        [id]
    );
    return resultado[0];
};

// Crear jornada
const crearJornada = async (datos) => {
    const [resultado] = await db.query(
        `INSERT INTO jornada
        (id_emp, jor_titulo, jor_fecha, jor_hora,
         jor_ubicacion, jor_tipo, jor_descripcion)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            datos.id_emp,
            datos.jor_titulo,
            datos.jor_fecha,
            datos.jor_hora,
            datos.jor_ubicacion,
            datos.jor_tipo,
            datos.jor_descripcion
        ]
    );

    return resultado.insertId;
};

// Actualizar jornada
const actualizarJornada = async (id, datos) => {
    const [resultado] = await db.query(
        `UPDATE jornada SET
        id_emp = ?,
        jor_titulo = ?,
        jor_fecha = ?,
        jor_hora = ?,
        jor_ubicacion = ?,
        jor_tipo = ?,
        jor_descripcion = ?
        WHERE id_jor = ?`,
        [
            datos.id_emp,
            datos.jor_titulo,
            datos.jor_fecha,
            datos.jor_hora,
            datos.jor_ubicacion,
            datos.jor_tipo,
            datos.jor_descripcion,
            id
        ]
    );

    return resultado.affectedRows;
};

// Eliminar jornada
const eliminarJornada = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM jornada WHERE id_jor = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerJornadas,
    obtenerJornadaPorId,
    crearJornada,
    actualizarJornada,
    eliminarJornada
};
