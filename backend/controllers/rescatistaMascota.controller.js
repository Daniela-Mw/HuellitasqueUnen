
const db = require('../config/database');
const fs = require('fs');

// Obtener el ID del rescatista asociado al usuario autenticado
const obtenerIdRescatista = async (idUsuario) => {
    const [resultado] = await db.query(
        `SELECT r.id_resc
         FROM usuario u
         INNER JOIN rescatista r ON r.id_pers = u.id_pers
         WHERE u.id_usr = ? AND u.id_rol = 3`,
        [idUsuario]
    );

    return resultado[0]?.id_resc || null;
};

// Eliminar un archivo subido si ocurre un error
const eliminarArchivoSubido = (req) => {
    if (req.file?.path && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
    }
};

// Obtener la ruta pública de la fotografía subida
const obtenerRutaFotografia = (req) => {
    if (!req.file) {
        return null;
    }

    return `/uploads/mascotas/${req.file.filename}`;
};

// Validar los datos de la mascota
const validarDatosMascota = (datos) => {
    const {
        masc_nombre,
        masc_genero,
        masc_tamano,
        masc_esterilizado,
        id_raza
    } = datos;

    if (
        !masc_nombre ||
        !masc_genero ||
        !masc_tamano ||
        !masc_esterilizado ||
        !id_raza
    ) {
        return 'Debes completar el nombre, género, tamaño, esterilización y raza de la mascota';
    }

    if (!['Macho', 'Hembra'].includes(masc_genero)) {
        return 'El género seleccionado no es válido';
    }

    if (!['Pequeño', 'Mediano', 'Grande'].includes(masc_tamano)) {
        return 'El tamaño seleccionado no es válido';
    }

    if (!['Esterilizado', 'Sin esterilizar'].includes(masc_esterilizado)) {
        return 'El estado de esterilización no es válido';
    }

    if (!Number.isInteger(Number(id_raza)) || Number(id_raza) <= 0) {
        return 'Debes seleccionar una raza válida';
    }

    return null;
};

// Obtener las mascotas del rescatista autenticado
const obtenerMisMascotas = async (req, res) => {
    try {
        const idRescatista = await obtenerIdRescatista(req.usuario.id_usr);

        if (!idRescatista) {
            return res.status(404).json({
                mensaje: 'No se encontró el perfil de rescatista asociado a tu usuario'
            });
        }

        const [mascotas] = await db.query(
            `SELECT
                m.*,
                r.raza_nombre,
                e.especie_masc,
                CONCAT_WS(' ',
                    p.pers_primer_nombre,
                    p.pers_segundo_nombre,
                    p.pers_primer_apellido,
                    p.pers_segundo_apellido
                ) AS rescatista_nombre
             FROM mascota m
             INNER JOIN raza r ON m.id_raza = r.id_raza
             INNER JOIN especie_mascota e ON r.id_tipo = e.id_tipo
             INNER JOIN rescatista resc ON m.id_resc = resc.id_resc
             INNER JOIN persona p ON resc.id_pers = p.id_pers
             WHERE m.id_resc = ?
             ORDER BY m.id_masc DESC`,
            [idRescatista]
        );

        return res.status(200).json(mascotas);

    } catch (error) {
        console.error('Error al consultar las mascotas del rescatista:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar tus mascotas'
        });
    }
};

// Registrar una mascota
const registrarMiMascota = async (req, res) => {
    try {
        const idRescatista = await obtenerIdRescatista(req.usuario.id_usr);

        if (!idRescatista) {
            eliminarArchivoSubido(req);

            return res.status(404).json({
                mensaje: 'No se encontró el perfil de rescatista asociado a tu usuario'
            });
        }

        const errorValidacion = validarDatosMascota(req.body);

        if (errorValidacion) {
            eliminarArchivoSubido(req);

            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        const {
            masc_nombre,
            masc_genero,
            masc_valor_edad,
            masc_unidad_edad,
            masc_estado_salud,
            masc_tamano,
            masc_esterilizado,
            masc_estado_adop,
            masc_fecha_adopcion,
            masc_descripcion,
            id_raza,
            masc_raza_otra
        } = req.body;

        const [raza] = await db.query(
            'SELECT id_raza FROM raza WHERE id_raza = ?',
            [id_raza]
        );

        if (raza.length === 0) {
            eliminarArchivoSubido(req);

            return res.status(400).json({
                mensaje: 'La raza seleccionada no existe'
            });
        }

        const fotografia = obtenerRutaFotografia(req);

        const [resultado] = await db.query(
            `INSERT INTO mascota (
                masc_nombre,
                masc_genero,
                masc_valor_edad,
                masc_unidad_edad,
                masc_estado_salud,
                masc_tamano,
                masc_esterilizado,
                masc_estado_adop,
                masc_fecha_adopcion,
                masc_descripcion,
                id_raza,
                masc_raza_otra,
                id_resc,
                id_adopt,
                masc_fotografia
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?)`,
            [
                masc_nombre.trim(),
                masc_genero,
                masc_valor_edad ?? null,
                masc_unidad_edad ?? null,
                masc_estado_salud ?? 'Sano',
                masc_tamano,
                masc_esterilizado,
                masc_estado_adop ?? 'Disponible',
                masc_fecha_adopcion || null,
                masc_descripcion ?? null,
                Number(id_raza),
                masc_raza_otra ?? null,
                idRescatista,
                fotografia
            ]
        );

        return res.status(201).json({
            mensaje: 'Mascota registrada correctamente',
            id_masc: resultado.insertId,
            masc_fotografia: fotografia
        });

    } catch (error) {
        eliminarArchivoSubido(req);

        console.error('Error al registrar mascota del rescatista:', error);

        return res.status(500).json({
            mensaje: 'Error al registrar la mascota'
        });
    }
};

// Consultar una mascota propia por su ID
const obtenerMiMascotaPorId = async (req, res) => {
    try {
        const idRescatista = await obtenerIdRescatista(req.usuario.id_usr);

        if (!idRescatista) {
            return res.status(404).json({
                mensaje: 'No se encontró el perfil de rescatista'
            });
        }

        const [resultado] = await db.query(
            `SELECT
                m.*,
                r.raza_nombre,
                e.especie_masc
             FROM mascota m
             INNER JOIN raza r ON m.id_raza = r.id_raza
             INNER JOIN especie_mascota e ON r.id_tipo = e.id_tipo
             WHERE m.id_masc = ? AND m.id_resc = ?`,
            [req.params.id, idRescatista]
        );

        if (resultado.length === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró esa mascota en tus registros'
            });
        }

        return res.status(200).json(resultado[0]);

    } catch (error) {
        console.error('Error al consultar mascota:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar la mascota'
        });
    }
};

// Actualizar una mascota propia
const actualizarMiMascota = async (req, res) => {
    try {
        const idRescatista = await obtenerIdRescatista(req.usuario.id_usr);

        if (!idRescatista) {
            eliminarArchivoSubido(req);

            return res.status(404).json({
                mensaje: 'No se encontró el perfil de rescatista'
            });
        }

        const errorValidacion = validarDatosMascota(req.body);

        if (errorValidacion) {
            eliminarArchivoSubido(req);

            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        const {
            masc_nombre,
            masc_genero,
            masc_valor_edad,
            masc_unidad_edad,
            masc_estado_salud,
            masc_tamano,
            masc_esterilizado,
            masc_estado_adop,
            masc_fecha_adopcion,
            masc_descripcion,
            id_raza,
            masc_raza_otra
        } = req.body;

        // Comprobar que la mascota pertenece al rescatista
        const [mascotaExistente] = await db.query(
            `SELECT id_masc
             FROM mascota
             WHERE id_masc = ? AND id_resc = ?`,
            [req.params.id, idRescatista]
        );

        if (mascotaExistente.length === 0) {
            eliminarArchivoSubido(req);

            return res.status(404).json({
                mensaje: 'No se encontró esa mascota en tus registros'
            });
        }

        const [raza] = await db.query(
            'SELECT id_raza FROM raza WHERE id_raza = ?',
            [id_raza]
        );

        if (raza.length === 0) {
            eliminarArchivoSubido(req);

            return res.status(400).json({
                mensaje: 'La raza seleccionada no existe'
            });
        }

        const fotografia = obtenerRutaFotografia(req);

        await db.query(
            `UPDATE mascota
             SET
                masc_nombre = ?,
                masc_genero = ?,
                masc_valor_edad = ?,
                masc_unidad_edad = ?,
                masc_estado_salud = ?,
                masc_tamano = ?,
                masc_esterilizado = ?,
                masc_estado_adop = ?,
                masc_fecha_adopcion = ?,
                masc_descripcion = ?,
                id_raza = ?,
                masc_raza_otra = ?,
                masc_fotografia = COALESCE(?, masc_fotografia)
             WHERE id_masc = ? AND id_resc = ?`,
            [
                masc_nombre.trim(),
                masc_genero,
                masc_valor_edad ?? null,
                masc_unidad_edad ?? null,
                masc_estado_salud ?? 'Sano',
                masc_tamano,
                masc_esterilizado,
                masc_estado_adop ?? 'Disponible',
                masc_fecha_adopcion || null,
                masc_descripcion ?? null,
                Number(id_raza),
                masc_raza_otra ?? null,
                fotografia,
                req.params.id,
                idRescatista
            ]
        );

        return res.status(200).json({
            mensaje: 'Mascota actualizada correctamente',
            masc_fotografia: fotografia
        });

    } catch (error) {
        eliminarArchivoSubido(req);

        console.error('Error al actualizar mascota:', error);

        return res.status(500).json({
            mensaje: 'Error al actualizar la mascota'
        });
    }
};

// Eliminar una mascota propia
const eliminarMiMascota = async (req, res) => {
    try {
        const idRescatista = await obtenerIdRescatista(req.usuario.id_usr);

        if (!idRescatista) {
            return res.status(404).json({
                mensaje: 'No se encontró el perfil de rescatista'
            });
        }

        const [resultado] = await db.query(
            'DELETE FROM mascota WHERE id_masc = ? AND id_resc = ?',
            [req.params.id, idRescatista]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró esa mascota en tus registros'
            });
        }

        return res.status(200).json({
            mensaje: 'Mascota eliminada correctamente'
        });

    } catch (error) {
        console.error('Error al eliminar mascota:', error);

        return res.status(500).json({
            mensaje: 'Error al eliminar la mascota'
        });
    }
};

// Exportar funciones para las rutas
module.exports = {
    obtenerMisMascotas,
    registrarMiMascota,
    obtenerMiMascotaPorId,
    actualizarMiMascota,
    eliminarMiMascota
};
