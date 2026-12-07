
const express = require('express');
const router = express.Router();

const solicitudController = require('../controllers/solicitudAdopcion.controller');

// Listar solicitudes
router.get('/', solicitudController.listarSolicitudes);

// Consultar solicitud
router.get('/:id', solicitudController.obtenerSolicitud);

// Registrar solicitud
router.post('/', solicitudController.registrarSolicitud);

// Actualizar solicitud
router.put('/:id', solicitudController.modificarSolicitud);

// Eliminar solicitud
router.delete('/:id', solicitudController.borrarSolicitud);

module.exports = router;
