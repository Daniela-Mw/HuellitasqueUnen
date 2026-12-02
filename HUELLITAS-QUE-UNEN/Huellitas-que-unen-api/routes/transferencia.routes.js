
const express = require('express');
const router = express.Router();

const TransferenciaController = require('../controllers/transferencia.controller');

// Consultar todas las transferencias
router.get('/', TransferenciaController.listarTransferencias);

// Consultar una transferencia por ID
router.get('/:id', TransferenciaController.buscarTransferencia);

// Registrar una transferencia
router.post('/', TransferenciaController.crearTransferencia);

// Actualizar una transferencia
router.put('/:id', TransferenciaController.editarTransferencia);

// Eliminar una transferencia
router.delete('/:id', TransferenciaController.borrarTransferencia);

module.exports = router;
