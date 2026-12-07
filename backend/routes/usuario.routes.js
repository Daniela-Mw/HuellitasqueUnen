
const express = require('express');
const router = express.Router();

const UsuarioController = require('../controllers/usuario.controller');

// Importar middlewares
const { verificarToken } = require('../middlewares/auth.middleware');
const { verificarRol } = require('../middlewares/role.middleware');

// Consultar todos los usuarios (solo administrador)
router.get(
    '/',
    verificarToken,
    verificarRol(1),
    UsuarioController.listarUsuarios
);

// Consultar un usuario por su ID (solo administrador)
router.get(
    '/:id',
    verificarToken,
    verificarRol(1),
    UsuarioController.buscarUsuario
);

// Registrar un usuario
router.post('/', UsuarioController.crearUsuario);

// Iniciar sesión
router.post('/login', UsuarioController.iniciarSesion);

// Actualizar un usuario (solo administrador)
router.put(
    '/:id',
    verificarToken,
    verificarRol(1),
    UsuarioController.actualizarUsuario
);

// Cambiar el estado de una cuenta (solo administrador)
router.patch(
    '/:id/estado',
    verificarToken,
    verificarRol(1),
    UsuarioController.cambiarEstadoUsuario
);

module.exports = router;
