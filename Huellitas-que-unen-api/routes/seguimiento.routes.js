
const express = require('express');
const router = express.Router();

const seguimientoController = require('../controllers/seguimiento.controller');

// Listar seguimientos
router.get('/', seguimientoController.listarSeguimientos);

// Consultar un seguimiento
router.get('/:id', seguimientoController.obtenerSeguimiento);

// Registrar seguimiento
router.post('/', seguimientoController.registrarSeguimiento);

// Actualizar seguimiento
router.put('/:id', seguimientoController.modificarSeguimiento);

// Eliminar seguimiento
router.delete('/:id', seguimientoController.borrarSeguimiento);

module.exports = router;
