
const express = require('express');
const router = express.Router();

const especieController = require('../controllers/especie.controller');

// Listar todas las especies
router.get('/', especieController.obtenerEspecies);

// Consultar una especie
router.get('/:id', especieController.obtenerEspeciePorId);

// Registrar una especie
router.post('/', especieController.crearEspecie);

// Actualizar una especie
router.put('/:id', especieController.actualizarEspecie);

// Eliminar una especie
router.delete('/:id', especieController.eliminarEspecie);

module.exports = router;
