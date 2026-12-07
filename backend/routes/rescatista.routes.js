
const express = require('express');
const router = express.Router();

const rescatistaController = require('../controllers/rescatista.controller');
const rescatistaMascotaController = require('../controllers/rescatistaMascota.controller');

const { verificarToken } = require('../middlewares/auth.middleware');
const { verificarRol } = require('../middlewares/role.middleware');
const upload = require('../middlewares/upload.middleware');

// Rutas privadas para el rescatista autenticado
router.get(
    '/mis-mascotas',
    verificarToken,
    verificarRol(3),
    rescatistaMascotaController.obtenerMisMascotas
);

router.post(
    '/mis-mascotas',
    verificarToken,
    verificarRol(3),
    upload.single('masc_fotografia'),
    rescatistaMascotaController.registrarMiMascota
);

router.get(
    '/mis-mascotas/:id',
    verificarToken,
    verificarRol(3),
    rescatistaMascotaController.obtenerMiMascotaPorId
);

router.put(
    '/mis-mascotas/:id',
    verificarToken,
    verificarRol(3),
    upload.single('masc_fotografia'),
    rescatistaMascotaController.actualizarMiMascota
);

router.delete(
    '/mis-mascotas/:id',
    verificarToken,
    verificarRol(3),
    rescatistaMascotaController.eliminarMiMascota
);

// Rutas generales de rescatistas
router.get('/', rescatistaController.obtenerRescatistas);
router.get('/:id', rescatistaController.obtenerRescatistaPorId);
router.post('/', rescatistaController.crearRescatista);
router.put('/:id', rescatistaController.actualizarRescatista);
router.delete('/:id', rescatistaController.eliminarRescatista);

module.exports = router;
