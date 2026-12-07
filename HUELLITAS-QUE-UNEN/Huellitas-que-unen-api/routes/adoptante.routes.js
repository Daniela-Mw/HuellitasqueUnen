
const express = require('express');
const router = express.Router();

const AdoptanteController = require('../controllers/adoptante.controller');

// Consultar todos los adoptantes
router.get('/', AdoptanteController.listarAdoptantes);

// Consultar un adoptante por ID
router.get('/:id', AdoptanteController.buscarAdoptante);

// Registrar un adoptante
router.post('/', AdoptanteController.crearAdoptante);

// Actualizar un adoptante
router.put('/:id', AdoptanteController.editarAdoptante);

// Eliminar un adoptante
router.delete('/:id', AdoptanteController.borrarAdoptante);

module.exports = router;
