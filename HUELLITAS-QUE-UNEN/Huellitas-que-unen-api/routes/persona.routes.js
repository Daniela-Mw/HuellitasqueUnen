
const express = require('express');
const router = express.Router();

const PersonaController = require('../controllers/persona.controller');

// Consultar todas las personas
router.get('/', PersonaController.listarPersonas);

// Consultar una persona por su ID
router.get('/:id', PersonaController.buscarPersona);

// Registrar una persona nueva
router.post('/', PersonaController.crearPersona);

// Actualizar una persona por su ID
router.put('/:id', PersonaController.actualizarPersona);

// Eliminar una persona por su ID
router.delete('/:id', PersonaController.eliminarPersona);

module.exports = router;
