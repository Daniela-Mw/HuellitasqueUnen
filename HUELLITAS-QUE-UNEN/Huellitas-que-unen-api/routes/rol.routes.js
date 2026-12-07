
const express = require('express');
const router = express.Router();

const rolController = require('../controllers/rol.controller');

// Listar roles
router.get('/', rolController.listarRoles);

// Consultar rol por ID
router.get('/:id', rolController.obtenerRol);

// Registrar rol
router.post('/', rolController.registrarRol);

// Actualizar rol
router.put('/:id', rolController.modificarRol);

// Eliminar rol
router.delete('/:id', rolController.borrarRol);

module.exports = router;
