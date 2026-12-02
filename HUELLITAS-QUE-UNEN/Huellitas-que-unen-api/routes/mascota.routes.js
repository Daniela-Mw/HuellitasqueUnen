
const express = require('express');
const router = express.Router();

const MascotaController = require('../controllers/mascota.controller');

// Rutas del módulo Mascotas
router.get('/', MascotaController.listarMascotas);
router.get('/:id', MascotaController.buscarMascota);
router.post('/', MascotaController.crearMascota);
router.put('/:id', MascotaController.editarMascota);
router.delete('/:id', MascotaController.borrarMascota);

module.exports = router;
