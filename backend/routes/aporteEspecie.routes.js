
const express = require('express');
const router = express.Router();

const AporteEspecieController = require('../controllers/aporteEspecie.controller');

// Consultar todos los aportes en especie
router.get('/', AporteEspecieController.listarAportesEspecie);

// Consultar un aporte en especie por ID
router.get('/:id', AporteEspecieController.buscarAporteEspecie);

// Registrar un aporte en especie
router.post('/', AporteEspecieController.crearAporteEspecie);

// Actualizar un aporte en especie
router.put('/:id', AporteEspecieController.editarAporteEspecie);

// Eliminar un aporte en especie
router.delete('/:id', AporteEspecieController.borrarAporteEspecie);

module.exports = router;
