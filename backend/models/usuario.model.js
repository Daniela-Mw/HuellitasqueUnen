
const db = require('../config/database');

// Obtener todos los usuarios
const obtenerUsuarios = async () => {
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

    const [resultados] = await db.query(sql);
    return resultados;
};

// Buscar un usuario por su ID
const obtenerUsuarioPorId = async (id) => {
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
            p.pers_tipo_documento,
            p.pers_documento,
            p.pers_correo,
            p.pers_telefono,
            p.pers_direccion,
            p.pers_ciudad,
            r.rol_nombre
        FROM usuario u
        INNER JOIN persona p ON u.id_pers = p.id_pers
        INNER JOIN rol r ON u.id_rol = r.id_rol
        WHERE u.id_usr = ?
    `;

    const [resultados] = await db.query(sql, [id]);
    return resultados;
};

// Buscar un usuario por su correo electrónico
const buscarUsuarioPorCorreo = async (correo) => {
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

    const [resultados] = await db.query(sql, [correo]);
    return resultados;
};

// Registrar un usuario nuevo
const registrarUsuario = async (usuario) => {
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

    const [resultado] = await db.query(sql, valores);
    return resultado;
};

// Actualizar los datos personales y de la cuenta de un usuario
const actualizarUsuario = async (id, usuario) => {
    try {
        await db.beginTransaction();

        // Buscar la persona asociada al usuario
        const [usuarios] = await db.query(
            'SELECT id_pers FROM usuario WHERE id_usr = ?',
            [id]
        );

        if (usuarios.length === 0) {
            await db.rollback();
            return { affectedRows: 0 };
        }

        const idPersona = usuarios[0].id_pers;

        // Actualizar los datos personales
        await db.query(`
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
        `, [
            usuario.pers_primer_nombre,
            usuario.pers_segundo_nombre || null,
            usuario.pers_primer_apellido,
            usuario.pers_segundo_apellido || null,
            usuario.pers_tipo_documento,
            usuario.pers_documento,
            usuario.pers_correo,
            usuario.pers_telefono || null,
            usuario.pers_direccion || null,
            usuario.pers_ciudad || null,
            idPersona
        ]);

        // Preparar la actualización de la cuenta
        let sql = `
            UPDATE usuario SET
                id_rol = ?,
                usr_estado_cuenta = ?
        `;

        const valores = [
            usuario.id_rol,
            usuario.usr_estado_cuenta
        ];

        // Actualizar contraseña solamente si se proporcionó una nueva
        if (usuario.usr_contrasena) {
            sql += ', usr_contrasena = ?';
            valores.push(usuario.usr_contrasena);
        }

        sql += ' WHERE id_usr = ?';
        valores.push(id);

        await db.query(sql, valores);

        await db.commit();

        return { affectedRows: 1 };

    } catch (error) {
        await db.rollback();
        throw error;
    }
};

// Cambiar el estado de una cuenta
const cambiarEstadoUsuario = async (id, estado) => {
    const sql = `
        UPDATE usuario
        SET usr_estado_cuenta = ?
        WHERE id_usr = ?
    `;

    const [resultado] = await db.query(sql, [estado, id]);
    return resultado;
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
