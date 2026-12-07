
const express = require('express');
const router = express.Router();

const DashboardController = require('../controllers/dashboard.controller');

const { verificarToken } = require('../middlewares/auth.middleware');
const { verificarRol } = require('../middlewares/role.middleware');

// Estadísticas generales: solo administrador
router.get(
    '/estadisticas',
    verificarToken,
    verificarRol(1),
    DashboardController.obtenerEstadisticas
);

// Estadísticas de mascotas: solo administrador
router.get(
    '/estadisticas/mascotas',
    verificarToken,
    verificarRol(1),
    DashboardController.obtenerEstadisticasMascotas
);

// Estadísticas de solicitudes: solo administrador
router.get(
    '/estadisticas/solicitudes',
    verificarToken,
    verificarRol(1),
    DashboardController.obtenerEstadisticasSolicitudes
);

// Estadísticas de usuarios: solo administrador
router.get(
    '/estadisticas/usuarios',
    verificarToken,
    verificarRol(1),
    DashboardController.obtenerEstadisticasUsuarios
);

// Estadísticas personales: solo rescatista
router.get(
    '/estadisticas/rescatista',
    verificarToken,
    verificarRol(3),
    DashboardController.obtenerEstadisticasRescatista
);

module.exports = router;
