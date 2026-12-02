
const express = require('express');
const router = express.Router();

const esterilizacionController = require('../controllers/esterilizacion.controller');

router.get('/', esterilizacionController.obtenerEsterilizaciones);
router.get('/:id', esterilizacionController.obtenerEsterilizacionPorId);
router.post('/', esterilizacionController.crearEsterilizacion);
router.put('/:id', esterilizacionController.actualizarEsterilizacion);
router.delete('/:id', esterilizacionController.eliminarEsterilizacion);

module.exports = router;
