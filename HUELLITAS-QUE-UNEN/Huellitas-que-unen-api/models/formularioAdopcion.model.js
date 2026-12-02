
const db = require('../config/database');

// Obtener todos los formularios
const obtenerFormularios = async () => {
    const [resultado] = await db.query(
        'SELECT * FROM formulario_adopcion ORDER BY id_form ASC'
    );
    return resultado;
};

// Obtener formulario por ID
const obtenerFormularioPorId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM formulario_adopcion WHERE id_form = ?',
        [id]
    );
    return resultado[0];
};

// Crear formulario
const crearFormulario = async (datos) => {
    const [resultado] = await db.query(
        `INSERT INTO formulario_adopcion
        (id_soli, form_fecha, form_respuestas)
        VALUES (?, COALESCE(?, CURDATE()), ?)`,
        [
            datos.id_soli,
            datos.form_fecha || null,
            datos.form_respuestas || null
        ]
    );

    return resultado.insertId;
};

// Actualizar formulario
const actualizarFormulario = async (id, datos) => {
    const [resultado] = await db.query(
        `UPDATE formulario_adopcion SET
        id_soli = ?,
        form_fecha = COALESCE(?, form_fecha),
        form_respuestas = ?
        WHERE id_form = ?`,
        [
            datos.id_soli,
            datos.form_fecha || null,
            datos.form_respuestas || null,
            id
        ]
    );

    return resultado.affectedRows;
};

// Eliminar formulario
const eliminarFormulario = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM formulario_adopcion WHERE id_form = ?',
        [id]
    );

    return resultado.affectedRows;
};

module.exports = {
    obtenerFormularios,
    obtenerFormularioPorId,
    crearFormulario,
    actualizarFormulario,
    eliminarFormulario
};
