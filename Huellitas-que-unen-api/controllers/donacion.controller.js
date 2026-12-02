
const Donacion = require('../models/donacion.model');

// Validar identificadores opcionales
const validarIdOpcional = (valor) => {
    if (valor === undefined || valor === null || valor === '') {
        return true;
    }

    return Number.isInteger(Number(valor)) && Number(valor) > 0;
};

// Validar identificador de la donación
const validarId = (id) => {
    return Number.isInteger(Number(id)) && Number(id) > 0;
};

// Listar todas las donaciones
exports.listarDonaciones = (req, res) => {
    Donacion.obtenerDonaciones((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar las donaciones',
                error: error.message
            });
        }

        res.json(resultados);
    });
};

// Buscar una donación por ID
exports.buscarDonacion = (req, res) => {
    const { id } = req.params;

    if (!validarId(id)) {
        return res.status(400).json({
            mensaje: 'El ID de la donación no es válido'
        });
    }

    Donacion.obtenerDonacionPorId(id, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar la donación',
                error: error.message
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'Donación no encontrada'
            });
        }

        res.json(resultados[0]);
    });
};

// Registrar una donación
exports.crearDonacion = (req, res) => {
    const datos = req.body;

    const campos = [
        'id_adopt',
        'id_usr',
        'id_resc',
        'id_masc'
    ];

    for (const campo of campos) {
        if (!validarIdOpcional(datos[campo])) {
            return res.status(400).json({
                mensaje: `El campo ${campo} debe contener un ID válido`
            });
        }
    }

    Donacion.registrarDonacion(datos, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                return res.status(400).json({
                    mensaje: 'Uno de los registros relacionados no existe'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al registrar la donación',
                error: error.message
            });
        }

        res.status(201).json({
            mensaje: 'Donación registrada correctamente',
            id_don: resultado.insertId
        });
    });
};

// Actualizar una donación
exports.editarDonacion = (req, res) => {
    const { id } = req.params;
    const datos = req.body;

    if (!validarId(id)) {
        return res.status(400).json({
            mensaje: 'El ID de la donación no es válido'
        });
    }

    const campos = [
        'id_adopt',
        'id_usr',
        'id_resc',
        'id_masc'
    ];

    for (const campo of campos) {
        if (!(campo in datos)) {
            return res.status(400).json({
                mensaje: `Debes enviar el campo ${campo}. Puedes enviar null si no aplica`
            });
        }

        if (!validarIdOpcional(datos[campo])) {
            return res.status(400).json({
                mensaje: `El campo ${campo} debe contener un ID válido o null`
            });
        }

        if (datos[campo] === '') {
            datos[campo] = null;
        }
    }

    Donacion.actualizarDonacion(id, datos, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                return res.status(400).json({
                    mensaje: 'Uno de los registros relacionados no existe'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al actualizar la donación',
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Donación no encontrada'
            });
        }

        res.json({
            mensaje: 'Donación actualizada correctamente'
        });
    });
};

// Eliminar una donación
exports.borrarDonacion = (req, res) => {
    const { id } = req.params;

    if (!validarId(id)) {
        return res.status(400).json({
            mensaje: 'El ID de la donación no es válido'
        });
    }

    Donacion.eliminarDonacion(id, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_ROW_IS_REFERENCED_2') {
                return res.status(409).json({
                    mensaje: 'No se puede eliminar esta donación porque tiene aportes relacionados'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al eliminar la donación',
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Donación no encontrada'
            });
        }

        res.json({
            mensaje: 'Donación eliminada correctamente'
        });
    });
};
