
const Transferencia = require('../models/transferencia.model');

// Validar una fecha con formato YYYY-MM-DD
const fechaValida = (fecha) => {
    if (typeof fecha !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        return false;
    }

    const fechaObjeto = new Date(`${fecha}T00:00:00`);
    return !Number.isNaN(fechaObjeto.getTime()) &&
        fechaObjeto.toISOString().slice(0, 10) === fecha;
};

// Listar todas las transferencias
const listarTransferencias = (req, res) => {
    Transferencia.obtenerTransferencias((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar las transferencias',
                error: error.message
            });
        }

        res.json(resultados);
    });
};

// Buscar una transferencia por ID
const buscarTransferencia = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensaje: 'El ID de la transferencia no es válido'
        });
    }

    Transferencia.obtenerTransferenciaPorId(id, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al buscar la transferencia',
                error: error.message
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró la transferencia'
            });
        }

        res.json(resultados[0]);
    });
};

// Registrar una transferencia
const crearTransferencia = (req, res) => {
    const { id_cta, transf_fecha, transf_monto } = req.body;

    if (
        !Number.isInteger(Number(id_cta)) ||
        Number(id_cta) <= 0
    ) {
        return res.status(400).json({
            mensaje: 'Debes proporcionar un ID de cuenta válido'
        });
    }

    if (
        transf_monto === undefined ||
        transf_monto === null ||
        transf_monto === '' ||
        !Number.isFinite(Number(transf_monto)) ||
        Number(transf_monto) <= 0
    ) {
        return res.status(400).json({
            mensaje: 'El monto debe ser un número mayor que cero'
        });
    }

    if (transf_fecha && !fechaValida(transf_fecha)) {
        return res.status(400).json({
            mensaje: 'La fecha debe tener un formato válido YYYY-MM-DD'
        });
    }

    Transferencia.registrarTransferencia(
        { id_cta, transf_fecha, transf_monto },
        (error, resultado) => {
            if (error) {
                if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                    return res.status(400).json({
                        mensaje: 'La cuenta de ahorros indicada no existe'
                    });
                }

                return res.status(500).json({
                    mensaje: 'Error al registrar la transferencia',
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: 'Transferencia registrada correctamente',
                id_transf: resultado.insertId
            });
        }
    );
};

// Actualizar una transferencia
const editarTransferencia = (req, res) => {
    const id = Number(req.params.id);
    const { id_cta, transf_fecha, transf_monto } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensaje: 'El ID de la transferencia no es válido'
        });
    }

    if (
        !Number.isInteger(Number(id_cta)) ||
        Number(id_cta) <= 0
    ) {
        return res.status(400).json({
            mensaje: 'Debes proporcionar un ID de cuenta válido'
        });
    }

    if (
        transf_monto === undefined ||
        transf_monto === null ||
        transf_monto === '' ||
        !Number.isFinite(Number(transf_monto)) ||
        Number(transf_monto) <= 0
    ) {
        return res.status(400).json({
            mensaje: 'El monto debe ser un número mayor que cero'
        });
    }

    if (transf_fecha && !fechaValida(transf_fecha)) {
        return res.status(400).json({
            mensaje: 'La fecha debe tener un formato válido YYYY-MM-DD'
        });
    }

    Transferencia.actualizarTransferencia(
        id,
        { id_cta, transf_fecha, transf_monto },
        (error, resultado) => {
            if (error) {
                if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                    return res.status(400).json({
                        mensaje: 'La cuenta de ahorros indicada no existe'
                    });
                }

                return res.status(500).json({
                    mensaje: 'Error al actualizar la transferencia',
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'No se encontró la transferencia'
                });
            }

            res.json({
                mensaje: 'Transferencia actualizada correctamente'
            });
        }
    );
};

// Eliminar una transferencia
const borrarTransferencia = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensaje: 'El ID de la transferencia no es válido'
        });
    }

    Transferencia.eliminarTransferencia(id, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_ROW_IS_REFERENCED_2') {
                return res.status(409).json({
                    mensaje: 'No se puede eliminar esta transferencia porque está relacionada con otro registro'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al eliminar la transferencia',
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró la transferencia'
            });
        }

        res.json({
            mensaje: 'Transferencia eliminada correctamente'
        });
    });
};

module.exports = {
    listarTransferencias,
    buscarTransferencia,
    crearTransferencia,
    editarTransferencia,
    borrarTransferencia
};
