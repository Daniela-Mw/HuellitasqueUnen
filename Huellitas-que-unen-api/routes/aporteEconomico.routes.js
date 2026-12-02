
const express = require('express');
const router = express.Router();

const AporteEconomicoController = require('../controllers/aporteEconomico.controller');

// Consultar todos los aportes económicos
router.get('/', AporteEconomicoController.listarAportesEconomicos);

// Consultar un aporte económico por ID
router.get('/:id', AporteEconomicoController.buscarAporteEconomico);

// Registrar un aporte económico
router.post('/', AporteEconomicoController.crearAporteEconomico);

// Actualizar un aporte económico
router.put('/:id', AporteEconomicoController.editarAporteEconomico);

// Eliminar un aporte económico
router.delete('/:id', AporteEconomicoController.borrarAporteEconomico);

module.exports = router;
