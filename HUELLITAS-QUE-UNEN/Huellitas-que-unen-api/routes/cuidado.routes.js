
const express = require('express');
const router = express.Router();

const cuidadoController = require('../controllers/cuidado.controller');

router.get('/', cuidadoController.obtenerCuidados);
router.get('/:id', cuidadoController.obtenerCuidadoPorId);
router.post('/', cuidadoController.crearCuidado);
router.put('/:id', cuidadoController.actualizarCuidado);
router.delete('/:id', cuidadoController.eliminarCuidado);

module.exports = router;
