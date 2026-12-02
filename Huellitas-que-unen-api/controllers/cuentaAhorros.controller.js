
const CuentaAhorros = require('../models/cuentaAhorros.model');

// Validar ID
const validarId = (id) => {
    return Number.isInteger(Number(id)) && Number(id) > 0;
};

// Validar datos de la cuenta
const validarDatos = (datos) => {
    const campos = [
        'cta_entidad_bancaria',
        'cta_numero',
        'cta_nom_propietario'
    ];

    return campos.every(campo =>
        typeof datos[campo] === 'string' &&
        datos[campo].trim() !== ''
    );
};

// Listar todas las cuentas
exports.listarCuentas = (req, res) => {
    CuentaAhorros.obtenerCuentas((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar las cuentas',
                error: error.message
            });
        }

        res.json(resultados);
    });
};

// Buscar una cuenta por ID
exports.buscarCuenta = (req, res) => {
    const { id } = req.params;

    if (!validarId(id)) {
        return res.status(400).json({
            mensaje: 'El ID de la cuenta no es válido'
        });
    }

    CuentaAhorros.obtenerCuentaPorId(id, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar la cuenta',
                error: error.message
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'Cuenta no encontrada'
            });
        }

        res.json(resultados[0]);
    });
};

// Registrar una cuenta
exports.crearCuenta = (req, res) => {
    const datos = req.body;

    if (!validarDatos(datos)) {
        return res.status(400).json({
            mensaje: 'Debes ingresar la entidad bancaria, el número de cuenta y el nombre del propietario'
        });
    }

    CuentaAhorros.registrarCuenta(datos, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al registrar la cuenta',
                error: error.message
            });
        }

        res.status(201).json({
            mensaje: 'Cuenta registrada correctamente',
            id_cta: resultado.insertId
        });
    });
};

// Actualizar una cuenta
exports.editarCuenta = (req, res) => {
    const { id } = req.params;
    const datos = req.body;

    if (!validarId(id)) {
        return res.status(400).json({
            mensaje: 'El ID de la cuenta no es válido'
        });
    }

    if (!validarDatos(datos)) {
        return res.status(400).json({
            mensaje: 'Debes ingresar todos los datos de la cuenta'
        });
    }

    CuentaAhorros.actualizarCuenta(id, datos, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al actualizar la cuenta',
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Cuenta no encontrada'
            });
        }

        res.json({
            mensaje: 'Cuenta actualizada correctamente'
        });
    });
};

// Eliminar una cuenta
exports.borrarCuenta = (req, res) => {
    const { id } = req.params;

    if (!validarId(id)) {
        return res.status(400).json({
            mensaje: 'El ID de la cuenta no es válido'
        });
    }

    CuentaAhorros.eliminarCuenta(id, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_ROW_IS_REFERENCED_2') {
                return res.status(409).json({
                    mensaje: 'No se puede eliminar la cuenta porque tiene transferencias asociadas'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al eliminar la cuenta',
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Cuenta no encontrada'
            });
        }

        res.json({
            mensaje: 'Cuenta eliminada correctamente'
        });
    });
};
