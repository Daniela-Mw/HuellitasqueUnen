
const db = require('../config/database');

// Obtener todos los usuarios
const obtenerUsuarios = (callback) => {
    const sql = `
        SELECT
            u.id_usr,
            u.id_pers,
            u.id_rol,
            u.usr_estado_cuenta,
            p.pers_primer_nombre,
            p.pers_segundo_nombre,
            p.pers_primer_apellido,
            p.pers_segundo_apellido,
            p.pers_correo,
            r.rol_nombre
        FROM usuario u
        INNER JOIN persona p ON u.id_pers = p.id_pers
        INNER JOIN rol r ON u.id_rol = r.id_rol
        ORDER BY u.id_usr ASC
    `;

    db.query(sql, (error, resultados) => {
        callback(error, resultados);
    });
};

// Buscar un usuario por su ID
const obtenerUsuarioPorId = (id, callback) => {
    const sql = `
        SELECT
            u.id_usr,
            u.id_pers,
            u.id_rol,
            u.usr_estado_cuenta,
            p.pers_primer_nombre,
            p.pers_segundo_nombre,
            p.pers_primer_apellido,
            p.pers_segundo_apellido,
            p.pers_correo,
            r.rol_nombre
        FROM usuario u
        INNER JOIN persona p ON u.id_pers = p.id_pers
        INNER JOIN rol r ON u.id_rol = r.id_rol
        WHERE u.id_usr = ?
    `;

    db.query(sql, [id], (error, resultados) => {
        callback(error, resultados);
    });
};

// Buscar un usuario por su correo electrónico
const buscarUsuarioPorCorreo = (correo, callback) => {
    const sql = `
        SELECT
            u.id_usr,
            u.id_pers,
            u.id_rol,
            u.usr_contrasena,
            u.usr_estado_cuenta,
            p.pers_correo,
            p.pers_primer_nombre,
            p.pers_primer_apellido,
            r.rol_nombre
        FROM usuario u
        INNER JOIN persona p ON u.id_pers = p.id_pers
        INNER JOIN rol r ON u.id_rol = r.id_rol
        WHERE p.pers_correo = ?
    `;

    db.query(sql, [correo], (error, resultados) => {
        callback(error, resultados);
    });
};

// Registrar un usuario nuevo
const registrarUsuario = (usuario, callback) => {
    const sql = `
        INSERT INTO usuario (
            id_pers,
            id_rol,
            usr_contrasena,
            usr_estado_cuenta
        ) VALUES (?, ?, ?, ?)
    `;

    const valores = [
        usuario.id_pers,
        usuario.id_rol,
        usuario.usr_contrasena,
        usuario.usr_estado_cuenta || 'Activa'
    ];

    db.query(sql, valores, (error, resultado) => {
        callback(error, resultado);
    });
};

// Actualizar los datos de un usuario
const actualizarUsuario = (id, usuario, callback) => {
    const sql = `
        UPDATE usuario SET
            id_rol = ?,
            usr_contrasena = ?,
            usr_estado_cuenta = ?
        WHERE id_usr = ?
    `;

    const valores = [
        usuario.id_rol,
        usuario.usr_contrasena,
        usuario.usr_estado_cuenta,
        id
    ];

    db.query(sql, valores, (error, resultado) => {
        callback(error, resultado);
    });
};

// Cambiar el estado de una cuenta
const cambiarEstadoUsuario = (id, estado, callback) => {
    const sql = `
        UPDATE usuario
        SET usr_estado_cuenta = ?
        WHERE id_usr = ?
    `;

    db.query(sql, [estado, id], (error, resultado) => {
        callback(error, resultado);
    });
};

// Exportar funciones
module.exports = {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    buscarUsuarioPorCorreo,
    registrarUsuario,
    actualizarUsuario,
    cambiarEstadoUsuario
};
