
const db = require('../config/database');

// Obtener estadísticas generales del panel administrativo
const obtenerEstadisticas = async () => {
    const sql = `
        SELECT
            (SELECT COUNT(id_usr)
             FROM usuario) AS total_usuarios,

            (SELECT COUNT(id_publi)
             FROM publicacion) AS total_publicaciones,

            (SELECT COUNT(id_soli)
             FROM solicitud_adopcion) AS total_solicitudes,

            (SELECT COUNT(id_don)
             FROM donacion) AS total_donaciones
    `;

    const [resultado] = await db.query(sql);
    return resultado[0];
};

// Obtener estadísticas de mascotas
const obtenerEstadisticasMascotas = async () => {
    const sql = `
        SELECT
            COUNT(m.id_masc) AS total_mascotas,

            SUM(m.masc_estado_adop = 'Disponible') AS disponibles,

            SUM(m.masc_estado_adop = 'En proceso') AS en_proceso,

            SUM(m.masc_estado_adop = 'Adoptado') AS adoptadas,

            SUM(m.masc_estado_adop = 'No disponible') AS no_disponibles,

            SUM(e.especie_masc = 'Perro') AS total_perros,

            SUM(e.especie_masc = 'Gato') AS total_gatos

        FROM mascota m
        INNER JOIN raza r ON m.id_raza = r.id_raza
        INNER JOIN especie_mascota e ON r.id_tipo = e.id_tipo
    `;

    const [resultado] = await db.query(sql);
    return resultado[0];
};

// Obtener estadísticas de solicitudes
const obtenerEstadisticasSolicitudes = async () => {
    const sql = `
        SELECT
            COUNT(id_soli) AS total_solicitudes,

            SUM(soli_estado = 'Pendiente') AS pendientes,

            SUM(soli_estado = 'Aprobada') AS aprobadas,

            SUM(soli_estado = 'Rechazada') AS rechazadas

        FROM solicitud_adopcion
    `;

    const [resultado] = await db.query(sql);
    return resultado[0];
};

// Obtener estadísticas de usuarios por rol
const obtenerEstadisticasUsuarios = async () => {
    const sql = `
        SELECT
            r.rol_nombre,
            COUNT(u.id_usr) AS total_usuarios,
            SUM(u.usr_estado_cuenta = 'Activa') AS activos,
            SUM(u.usr_estado_cuenta = 'Inactiva') AS inactivos,
            SUM(u.usr_estado_cuenta = 'Suspendida') AS suspendidos

        FROM rol r
        LEFT JOIN usuario u ON r.id_rol = u.id_rol
        GROUP BY r.id_rol, r.rol_nombre
        ORDER BY r.id_rol
    `;

    const [resultado] = await db.query(sql);
    return resultado;
};

// Obtener estadísticas de las mascotas del rescatista autenticado
const obtenerEstadisticasRescatista = async (idUsuario) => {
    const sql = `
        SELECT
            COUNT(m.id_masc) AS total_mascotas,

            COALESCE(
                SUM(m.masc_estado_adop = 'Disponible'), 0
            ) AS disponibles,

            COALESCE(
                SUM(m.masc_estado_adop = 'Adoptado'), 0
            ) AS adoptadas,

            COALESCE(
                SUM(m.masc_estado_salud = 'En tratamiento'), 0
            ) AS en_tratamiento

        FROM usuario u

        INNER JOIN rescatista r
            ON r.id_pers = u.id_pers

        LEFT JOIN mascota m
            ON m.id_resc = r.id_resc

        WHERE u.id_usr = ?
          AND u.id_rol = 3
    `;

    const [resultado] = await db.query(sql, [idUsuario]);

    return resultado[0] || null;
};

module.exports = {
    obtenerEstadisticas,
    obtenerEstadisticasMascotas,
    obtenerEstadisticasSolicitudes,
    obtenerEstadisticasUsuarios,
    obtenerEstadisticasRescatista
};
