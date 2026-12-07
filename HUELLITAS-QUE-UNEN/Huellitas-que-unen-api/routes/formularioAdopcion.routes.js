
const express = require('express');
const router = express.Router();

const formularioController = require('../controllers/formularioAdopcion.controller');

router.get('/', formularioController.obtenerFormularios);
router.get('/:id', formularioController.obtenerFormularioPorId);
router.post('/', formularioController.crearFormulario);
router.put('/:id', formularioController.actualizarFormulario);
router.delete('/:id', formularioController.eliminarFormulario);

module.exports = router;
