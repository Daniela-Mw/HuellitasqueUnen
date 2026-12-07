
const express = require('express');
const router = express.Router();

// Importar rutas
const personaRoutes = require('./persona.routes');
const usuarioRoutes = require('./usuario.routes');
const adoptanteRoutes = require('./adoptante.routes');
const aporteEconomicoRoutes = require('./aporteEconomico.routes');
const aporteEspecieRoutes = require('./aporteEspecie.routes');
const transferenciaRoutes = require('./transferencia.routes');
const donacionRoutes = require('./donacion.routes');
const mascotaRoutes = require('./mascota.routes');
const especieRoutes = require('./especie.routes');
const razaRoutes = require('./raza.routes');
const rescatistaRoutes = require('./rescatista.routes');
const empleadoRoutes = require('./empleado.routes');
const cargoRoutes = require('./cargo.routes');
const cuidadoRoutes = require('./cuidado.routes');
const esterilizacionRoutes = require('./esterilizacion.routes');
const formularioAdopcionRoutes = require('./formularioAdopcion.routes');
const jornadaRoutes = require('./jornada.routes');
const productoRoutes = require('./producto.routes');
const publicacionRoutes = require('./publicacion.routes');
const resenaRoutes = require('./resena.routes');
const rolRoutes = require('./rol.routes');
const seguimientoRoutes = require('./seguimiento.routes');
const solicitudAdopcionRoutes = require('./solicitudAdopcion.routes');
const dashboardRoutes = require('./dashboard.routes');

// Registrar rutas
router.use('/personas', personaRoutes);
router.use('/usuarios', usuarioRoutes);
router.use('/adoptantes', adoptanteRoutes);
router.use('/aportes-economicos', aporteEconomicoRoutes);
router.use('/aportes-especie', aporteEspecieRoutes);
router.use('/transferencias', transferenciaRoutes);
router.use('/donaciones', donacionRoutes);
router.use('/mascotas', mascotaRoutes);
router.use('/especies', especieRoutes);
router.use('/razas', razaRoutes);
router.use('/rescatistas', rescatistaRoutes);
router.use('/empleados', empleadoRoutes);
router.use('/cargos', cargoRoutes);
router.use('/cuidados', cuidadoRoutes);
router.use('/esterilizaciones', esterilizacionRoutes);
router.use('/formularios-adopcion', formularioAdopcionRoutes);
router.use('/jornadas', jornadaRoutes);
router.use('/productos', productoRoutes);
router.use('/publicaciones', publicacionRoutes);
router.use('/resenas', resenaRoutes);
router.use('/roles', rolRoutes);
router.use('/seguimientos', seguimientoRoutes);
router.use('/solicitudes-adopcion', solicitudAdopcionRoutes);
router.use('/dashboard', dashboardRoutes);

// Ruta de prueba
router.get('/prueba', (req, res) => {
    res.json({
        mensaje: 'Las rutas de Huellitas que Unen funcionan correctamente'
    });
});

module.exports = router;
