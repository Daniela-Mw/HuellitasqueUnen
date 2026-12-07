
const Usuario = require('../models/usuario.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

// Listar todos los usuarios
const listarUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.obtenerUsuarios();

        return res.status(200).json({
            datos: usuarios
        });

    } catch (error) {
        console.error('Error al listar usuarios:', error);

        return res.status(500).json({
            mensaje: 'Error al obtener los usuarios'
        });
    }
};

// Buscar un usuario por su ID
const buscarUsuario = async (req, res) => {
    try {
        const id = req.params.id;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                mensaje: 'El ID del usuario no es válido'
            });
        }

        const usuarios = await Usuario.obtenerUsuarioPorId(id);

        if (usuarios.length === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        return res.status(200).json({
            datos: usuarios[0]
        });

    } catch (error) {
        console.error('Error al buscar usuario:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar el usuario'
        });
    }
};

// Crear un usuario
const crearUsuario = async (req, res) => {
    try {
        const {
            id_pers,
            id_rol,
            usr_contrasena,
            usr_estado_cuenta
        } = req.body;

        if (!id_pers || !id_rol || !usr_contrasena) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        if (![2, 3, 4].includes(Number(id_rol))) {
            return res.status(400).json({
                mensaje: 'El rol seleccionado no está permitido'
            });
        }

        if (
            typeof usr_contrasena !== 'string' ||
            usr_contrasena.length < 8 ||
            usr_contrasena.length > 72
        ) {
            return res.status(400).json({
                mensaje: 'La contraseña debe tener entre 8 y 72 caracteres'
            });
        }

        const contrasenaEncriptada = await bcrypt.hash(
            usr_contrasena,
            10
        );

        const nuevoUsuario = {
            id_pers,
            id_rol: Number(id_rol),
            usr_contrasena: contrasenaEncriptada,
            usr_estado_cuenta: usr_estado_cuenta || 'Activa'
        };

        const resultado = await Usuario.registrarUsuario(nuevoUsuario);

        return res.status(201).json({
            mensaje: 'Usuario creado correctamente',
            id_usr: resultado.insertId
        });

    } catch (error) {
        console.error('Error al crear usuario:', error);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensaje: 'El usuario ya se encuentra registrado'
            });
        }

        return res.status(500).json({
            mensaje: 'Error al crear el usuario'
        });
    }
};

// Actualizar los datos personales y de la cuenta de un usuario
const actualizarUsuario = async (req, res) => {
    try {
        const id = req.params.id;

        const {
            pers_primer_nombre,
            pers_segundo_nombre,
            pers_primer_apellido,
            pers_segundo_apellido,
            pers_tipo_documento,
            pers_documento,
            pers_correo,
            pers_telefono,
            pers_direccion,
            pers_ciudad,
            id_rol,
            usr_contrasena,
            usr_estado_cuenta
        } = req.body;

        // Validar ID
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                mensaje: 'El ID del usuario no es válido'
            });
        }

        // Validar campos obligatorios
        if (
            !pers_primer_nombre?.trim() ||
            !pers_primer_apellido?.trim() ||
            !pers_tipo_documento ||
            !pers_documento?.trim() ||
            !pers_correo?.trim() ||
            !id_rol ||
            !usr_estado_cuenta
        ) {
            return res.status(400).json({
                mensaje: 'Completa todos los campos obligatorios'
            });
        }

        // Validar tipo de documento
        if (!['CC', 'CE', 'TI', 'PPT', 'PAS'].includes(pers_tipo_documento)) {
            return res.status(400).json({
                mensaje: 'El tipo de documento no es válido'
            });
        }

        // Validar ciudad
        if (pers_ciudad && !['Bogotá', 'Soacha'].includes(pers_ciudad)) {
            return res.status(400).json({
                mensaje: 'La ciudad seleccionada no es válida'
            });
        }

        // No permitir asignar el rol de Administrador
        if (![2, 3, 4].includes(Number(id_rol))) {
            return res.status(400).json({
                mensaje: 'El rol seleccionado no está permitido'
            });
        }

        // Validar estado de cuenta
        if (!['Activa', 'Inactiva', 'Suspendida'].includes(usr_estado_cuenta)) {
            return res.status(400).json({
                mensaje: 'El estado de la cuenta no es válido'
            });
        }

        const correo = pers_correo.trim().toLowerCase();
        const documento = pers_documento.trim();

        if (correo.length > 100) {
            return res.status(400).json({
                mensaje: 'El correo electrónico es demasiado largo'
            });
        }

        if (documento.length > 20) {
            return res.status(400).json({
                mensaje: 'El número de documento es demasiado largo'
            });
        }

        // La contraseña es opcional
        let contrasenaEncriptada = null;

        if (usr_contrasena) {
            if (
                typeof usr_contrasena !== 'string' ||
                usr_contrasena.length < 8 ||
                usr_contrasena.length > 72
            ) {
                return res.status(400).json({
                    mensaje: 'La nueva contraseña debe tener entre 8 y 72 caracteres'
                });
            }

            contrasenaEncriptada = await bcrypt.hash(
                usr_contrasena,
                10
            );
        }

        const datosUsuario = {
            pers_primer_nombre: pers_primer_nombre.trim(),
            pers_segundo_nombre: pers_segundo_nombre?.trim() || null,
            pers_primer_apellido: pers_primer_apellido.trim(),
            pers_segundo_apellido: pers_segundo_apellido?.trim() || null,
            pers_tipo_documento,
            pers_documento: documento,
            pers_correo: correo,
            pers_telefono: pers_telefono?.trim() || null,
            pers_direccion: pers_direccion?.trim() || null,
            pers_ciudad: pers_ciudad || null,
            id_rol: Number(id_rol),
            usr_contrasena: contrasenaEncriptada,
            usr_estado_cuenta
        };

        const resultado = await Usuario.actualizarUsuario(
            id,
            datosUsuario
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        return res.status(200).json({
            mensaje: 'Usuario actualizado correctamente'
        });

    } catch (error) {
        console.error('Error al actualizar usuario:', error);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensaje: 'El documento o correo electrónico ya está registrado en otra cuenta'
            });
        }

        return res.status(500).json({
            mensaje: 'Error al actualizar el usuario'
        });
    }
};

// Cambiar el estado de una cuenta
const cambiarEstadoUsuario = async (req, res) => {
    try {
        const id = req.params.id;
        const { usr_estado_cuenta } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                mensaje: 'El ID del usuario no es válido'
            });
        }

        if (!['Activa', 'Inactiva', 'Suspendida'].includes(usr_estado_cuenta)) {
            return res.status(400).json({
                mensaje: 'El estado de la cuenta no es válido'
            });
        }

        const resultado = await Usuario.cambiarEstadoUsuario(
            id,
            usr_estado_cuenta
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado o el estado no ha cambiado'
            });
        }

        return res.status(200).json({
            mensaje: 'Estado de la cuenta actualizado correctamente'
        });

    } catch (error) {
        console.error('Error al cambiar estado:', error);

        return res.status(500).json({
            mensaje: 'Error al cambiar el estado de la cuenta'
        });
    }
};

// Iniciar sesión
const iniciarSesion = async (req, res) => {
    try {
        const { pers_correo, usr_contrasena } = req.body;

        if (!pers_correo || !usr_contrasena) {
            return res.status(400).json({
                mensaje: 'Ingresa tu correo electrónico y contraseña'
            });
        }

        const correo = pers_correo.trim().toLowerCase();

        const usuarios = await Usuario.buscarUsuarioPorCorreo(correo);

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensaje: 'Correo electrónico o contraseña incorrectos'
            });
        }

        const usuario = usuarios[0];

        if (usuario.usr_estado_cuenta !== 'Activa') {
            return res.status(403).json({
                mensaje: 'Tu cuenta no se encuentra activa'
            });
        }

        const contrasenaValida = await bcrypt.compare(
            usr_contrasena,
            usuario.usr_contrasena
        );

        if (!contrasenaValida) {
            return res.status(401).json({
                mensaje: 'Correo electrónico o contraseña incorrectos'
            });
        }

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

        return res.status(200).json({
            mensaje: 'Inicio de sesión exitoso',
            token,
            usuario: {
                id_usr: usuario.id_usr,
                id_pers: usuario.id_pers,
                id_rol: usuario.id_rol,
                rol_nombre: usuario.rol_nombre,
                pers_correo: usuario.pers_correo,
                pers_primer_nombre: usuario.pers_primer_nombre,
                pers_primer_apellido: usuario.pers_primer_apellido
            }
        });

    } catch (error) {
        console.error('Error al iniciar sesión:', error);

        return res.status(500).json({
            mensaje: 'Error al iniciar sesión'
        });
    }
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
