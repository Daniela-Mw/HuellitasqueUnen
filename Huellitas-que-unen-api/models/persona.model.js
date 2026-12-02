
const db = require('../config/database');

// Obtener todas las personas
const obtenerPersonas = (callback) => {
    const sql = 'SELECT * FROM persona';

    db.query(sql)
        .then(([resultados]) => {
            callback(null, resultados);
        })
        .catch((error) => {
            callback(error, null);
        });
};

// Obtener una persona por su ID
const obtenerPersonaPorId = (id, callback) => {
    const sql = 'SELECT * FROM persona WHERE id_pers = ?';

    db.query(sql, [id])
        .then(([resultados]) => {
            callback(null, resultados);
        })
        .catch((error) => {
            callback(error, null);
        });
};

// Registrar una persona nueva
const registrarPersona = (persona, callback) => {
    const sql = `
        INSERT INTO persona (
            pers_primer_nombre,
            pers_segundo_nombre,
            pers_primer_apellido,
            pers_segundo_apellido,
            pers_tipo_documento,
            pers_documento,
            pers_correo,
            pers_telefono,
            pers_direccion,
            pers_ciudad
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const valores = [
        persona.pers_primer_nombre,
        persona.pers_segundo_nombre || null,
        persona.pers_primer_apellido,
        persona.pers_segundo_apellido || null,
        persona.pers_tipo_documento,
        persona.pers_documento,
        persona.pers_correo,
        persona.pers_telefono,
        persona.pers_direccion,
        persona.pers_ciudad
    ];

    db.query(sql, valores)
        .then(([resultado]) => {
            callback(null, resultado);
        })
        .catch((error) => {
            callback(error, null);
        });
};

// Actualizar los datos de una persona
const actualizarPersona = (id, persona, callback) => {
    const sql = `
        UPDATE persona SET
            pers_primer_nombre = ?,
            pers_segundo_nombre = ?,
            pers_primer_apellido = ?,
            pers_segundo_apellido = ?,
            pers_tipo_documento = ?,
            pers_documento = ?,
            pers_correo = ?,
            pers_telefono = ?,
            pers_direccion = ?,
            pers_ciudad = ?
        WHERE id_pers = ?
    `;

    const valores = [
        persona.pers_primer_nombre,
        persona.pers_segundo_nombre || null,
        persona.pers_primer_apellido,
        persona.pers_segundo_apellido || null,
        persona.pers_tipo_documento,
        persona.pers_documento,
        persona.pers_correo,
        persona.pers_telefono,
        persona.pers_direccion,
        persona.pers_ciudad,
        id
    ];

    db.query(sql, valores)
        .then(([resultado]) => {
            callback(null, resultado);
        })
        .catch((error) => {
            callback(error, null);
        });
};

// Eliminar una persona por su ID
const eliminarPersona = (id, callback) => {
    const sql = 'DELETE FROM persona WHERE id_pers = ?';

    db.query(sql, [id])
        .then(([resultado]) => {
            callback(null, resultado);
        })
        .catch((error) => {
            callback(error, null);
        });
};

// Exportar funciones
module.exports = {
    obtenerPersonas,
    obtenerPersonaPorId,
    registrarPersona,
    actualizarPersona,
    eliminarPersona
};
