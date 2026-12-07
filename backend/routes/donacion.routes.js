
const express = require('express');
const router = express.Router();

const DonacionController = require('../controllers/donacion.controller');

// Comprobar qué archivo está cargando Node.js
console.log(
    'Archivo controlador cargado:',
    require.resolve('../controllers/donacion.controller')
);

console.log(
    'Contenido del controlador:',
    DonacionController
);

// Rutas del módulo Donaciones
router.get('/', DonacionController.listarDonaciones);
router.get('/:id', DonacionController.buscarDonacion);
router.post('/', DonacionController.crearDonacion);
router.put('/:id', DonacionController.editarDonacion);
router.delete('/:id', DonacionController.borrarDonacion);

module.exports = router;
