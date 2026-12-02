
const express = require('express');
const router = express.Router();

const razaController = require('../controllers/raza.controller');

router.get('/', razaController.obtenerRazas);
router.get('/:id', razaController.obtenerRazaPorId);
router.post('/', razaController.crearRaza);
router.put('/:id', razaController.actualizarRaza);
router.delete('/:id', razaController.eliminarRaza);

module.exports = router;
