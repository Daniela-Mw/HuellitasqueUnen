
const express = require('express');
const router = express.Router();

const jornadaController = require('../controllers/jornada.controller');

router.get('/', jornadaController.obtenerJornadas);
router.get('/:id', jornadaController.obtenerJornadaPorId);
router.post('/', jornadaController.crearJornada);
router.put('/:id', jornadaController.actualizarJornada);
router.delete('/:id', jornadaController.eliminarJornada);

module.exports = router;
