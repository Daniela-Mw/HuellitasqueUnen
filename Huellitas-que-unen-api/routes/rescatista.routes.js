
const express = require('express');
const router = express.Router();

const rescatistaController = require('../controllers/rescatista.controller');

router.get('/', rescatistaController.obtenerRescatistas);
router.get('/:id', rescatistaController.obtenerRescatistaPorId);
router.post('/', rescatistaController.crearRescatista);
router.put('/:id', rescatistaController.actualizarRescatista);
router.delete('/:id', rescatistaController.eliminarRescatista);

module.exports = router;
