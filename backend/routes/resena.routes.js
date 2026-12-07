
const express = require('express');
const router = express.Router();

// Importar controlador
const resenaController = require('../controllers/resena.controller');

// Listar todas las reseñas
router.get('/', resenaController.listarResenas);

// Consultar una reseña
router.get('/:id', resenaController.obtenerResena);

// Registrar una reseña
router.post('/', resenaController.registrarResena);

// Actualizar una reseña
router.put('/:id', resenaController.modificarResena);

// Eliminar una reseña
router.delete('/:id', resenaController.borrarResena);

module.exports = router;
