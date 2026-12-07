
const express = require('express');
const router = express.Router();

const CuentaAhorrosController = require('../controllers/cuentaAhorros.controller');
const cuentaAhorrosRoutes = require('./cuentaAhorros.routes');

// Rutas del módulo Cuenta de ahorros
router.get('/', CuentaAhorrosController.listarCuentas);
router.get('/:id', CuentaAhorrosController.buscarCuenta);
router.post('/', CuentaAhorrosController.crearCuenta);
router.put('/:id', CuentaAhorrosController.editarCuenta);
router.delete('/:id', CuentaAhorrosController.borrarCuenta);
router.use('/cuentas-ahorros', cuentaAhorrosRoutes);


module.exports = router;
