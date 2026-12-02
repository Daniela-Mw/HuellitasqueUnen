
const express = require('express');
const router = express.Router();

const cargoController = require('../controllers/cargo.controller');

router.get('/', cargoController.obtenerCargos);
router.get('/:id', cargoController.obtenerCargoPorId);
router.post('/', cargoController.crearCargo);
router.put('/:id', cargoController.actualizarCargo);
router.delete('/:id', cargoController.eliminarCargo);

module.exports = router;
