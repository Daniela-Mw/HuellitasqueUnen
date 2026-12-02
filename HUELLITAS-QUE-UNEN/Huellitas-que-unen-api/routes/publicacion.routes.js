
const express = require('express');
const router = express.Router();

const publicacionController = require('../controllers/publicacion.controller');

// Listar publicaciones
router.get('/', publicacionController.listarPublicaciones);

// Obtener publicación por ID
router.get('/:id', publicacionController.obtenerPublicacion);

// Registrar publicación
router.post('/', publicacionController.registrarPublicacion);

// Actualizar publicación
router.put('/:id', publicacionController.modificarPublicacion);

// Eliminar publicación
router.delete('/:id', publicacionController.borrarPublicacion);

module.exports = router;
