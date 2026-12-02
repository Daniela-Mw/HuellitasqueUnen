
const Usuario = require('../models/usuario.model');
const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');

// Obtener todos los usuarios
const listarUsuarios = (req, res) => {

    Usuario.obtenerUsuarios((error, resultados) => {

        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar los usuarios',
                error: error.message
            });
        }

        res.status(200).json(resultados);
    });
};

// Buscar un usuario por su ID
const buscarUsuario = (req, res) => {

    const id = req.params.id;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            mensaje: 'El ID del usuario no es válido'
        });
    }

    Usuario.obtenerUsuarioPorId(id, (error, resultados) => {

        if (error) {
            return res.status(500).json({
                mensaje: 'Error al buscar el usuario',
                error: error.message
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        res.status(200).json(resultados[0]);
    });
};

// Registrar un usuario nuevo
const crearUsuario = async (req, res) => {

    try {

        const {
            id_pers,
            id_rol,
            usr_contrasena
        } = req.body;

        if (!id_pers || !id_rol || !usr_contrasena) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        if (!Number.isInteger(Number(id_pers)) || Number(id_pers) <= 0 ||
            !Number.isInteger(Number(id_rol)) || Number(id_rol) <= 0) {
            return res.status(400).json({
                mensaje: 'El ID de persona o el rol no son válidos'
            });
        }

        if (![2, 3, 4].includes(Number(id_rol))) {
            return res.status(400).json({
                mensaje: 'El rol seleccionado no está permitido para este registro'
            });
        }

        if (typeof usr_contrasena !== 'string' ||
            usr_contrasena.length < 8 ||
            usr_contrasena.length > 72) {
            return res.status(400).json({
                mensaje: 'La contraseña debe tener entre 8 y 72 caracteres'
            });
        }

        const contrasenaEncriptada = await bcrypt.hash(usr_contrasena, 10);

        const nuevoUsuario = {
            id_pers,
            id_rol,
            usr_contrasena: contrasenaEncriptada,
            usr_estado_cuenta: 'Activa'
        };

        Usuario.registrarUsuario(nuevoUsuario, (error, resultado) => {

            if (error) {

                if (error.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        mensaje: 'Esta persona ya tiene una cuenta registrada'
                    });
                }

                if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                    return res.status(400).json({
                        mensaje: 'La persona o el rol seleccionado no existe'
                    });
                }

                return res.status(500).json({
                    mensaje: 'Error al registrar el usuario',
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: 'Usuario registrado correctamente',
                id_usr: resultado.insertId
            });
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al proteger la contraseña',
            error: error.message
        });
    }
};

// Actualizar los datos de un usuario
const actualizarUsuario = async (req, res) => {

    try {

        const id = req.params.id;

        const {
            id_rol,
            usr_contrasena,
            usr_estado_cuenta
        } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                mensaje: 'El ID del usuario no es válido'
            });
        }

        if (!id_rol || !usr_contrasena || !usr_estado_cuenta) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        if (![2, 3, 4].includes(Number(id_rol))) {
            return res.status(400).json({
                mensaje: 'El rol seleccionado no está permitido'
            });
        }

        if (!['Activa', 'Inactiva', 'Suspendida'].includes(usr_estado_cuenta)) {
            return res.status(400).json({
                mensaje: 'El estado de la cuenta no es válido'
            });
        }

        if (typeof usr_contrasena !== 'string' ||
            usr_contrasena.length < 8 ||
            usr_contrasena.length > 72) {
            return res.status(400).json({
                mensaje: 'La contraseña debe tener entre 8 y 72 caracteres'
            });
        }

        const contrasenaEncriptada = await bcrypt.hash(usr_contrasena, 10);

        const datosUsuario = {
            id_rol,
            usr_contrasena: contrasenaEncriptada,
            usr_estado_cuenta
        };

        Usuario.actualizarUsuario(id, datosUsuario, (error, resultado) => {

            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al actualizar el usuario',
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'Usuario no encontrado'
                });
            }

            res.status(200).json({
                mensaje: 'Usuario actualizado correctamente'
            });
        });

    } catch (error) {

        res.status(500).json({
            mensaje: 'Error al proteger la contraseña',
            error: error.message
        });
    }
};

// Cambiar el estado de una cuenta
const cambiarEstadoUsuario = (req, res) => {

    const id = req.params.id;
    const { usr_estado_cuenta } = req.body;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            mensaje: 'El ID del usuario no es válido'
        });
    }

    const estadosPermitidos = ['Activa', 'Inactiva', 'Suspendida'];

    if (!estadosPermitidos.includes(usr_estado_cuenta)) {
        return res.status(400).json({
            mensaje: 'El estado de la cuenta no es válido'
        });
    }

    Usuario.cambiarEstadoUsuario(id, usr_estado_cuenta, (error, resultado) => {

        if (error) {
            return res.status(500).json({
                mensaje: 'Error al cambiar el estado de la cuenta',
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Estado de la cuenta actualizado correctamente'
        });
    });
};



// Iniciar sesión
const iniciarSesion = (req, res) => {

    const { pers_correo, usr_contrasena } = req.body;

    // Validar los campos
    if (!pers_correo || !usr_contrasena) {
        return res.status(400).json({
            mensaje: 'El correo y la contraseña son obligatorios'
        });
    }

    // Validar el formato del correo
    if (typeof pers_correo !== 'string' ||
        typeof usr_contrasena !== 'string') {
        return res.status(400).json({
            mensaje: 'Los datos ingresados no son válidos'
        });
    }

    // Buscar el usuario por correo
    Usuario.buscarUsuarioPorCorreo(pers_correo.trim().toLowerCase(), async (error, resultados) => {

        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar el usuario'
            });
        }

        // Verificar si existe
        if (resultados.length === 0) {
            return res.status(401).json({
                mensaje: 'Correo o contraseña incorrectos'
            });
        }

        const usuario = resultados[0];

        // Verificar el estado de la cuenta
        if (usuario.usr_estado_cuenta !== 'Activa') {
            return res.status(403).json({
                mensaje: 'La cuenta no está activa'
            });
        }

        try {

            // Comparar la contraseña
            const contrasenaCorrecta = await bcrypt.compare(
                usr_contrasena,
                usuario.usr_contrasena
            );

            if (!contrasenaCorrecta) {
                return res.status(401).json({
                    mensaje: 'Correo o contraseña incorrectos'
                });
            }

            // Crear token JWT
            const token = jwt.sign(
                {
                    id_usr: usuario.id_usr,
                    id_rol: usuario.id_rol
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: '8h'
                }
            );

            // Responder con los datos del usuario
            res.status(200).json({
                mensaje: 'Inicio de sesión exitoso',
                token: token,
                usuario: {
                    id_usr: usuario.id_usr,
                    nombre: usuario.pers_primer_nombre,
                    apellido: usuario.pers_primer_apellido,
                    correo: usuario.pers_correo,
                    id_rol: usuario.id_rol,
                    rol: usuario.rol_nombre
                }
            });

        } catch (error) {

            res.status(500).json({
                mensaje: 'Error al verificar la contraseña'
            });
        }
    });
};


// Exportar funciones
module.exports = {
    listarUsuarios,
    buscarUsuario,
    crearUsuario,
    actualizarUsuario,
    cambiarEstadoUsuario,
    iniciarSesion
};