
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
exports.listarDonaciones = async (req, res) => {
    try {
        const resultados = await Donacion.obtenerDonaciones();
        res.json(resultados);
    } catch (error) {
        console.error('Error al consultar donaciones:', error);

        res.status(500).json({
            mensaje: 'Error al consultar las donaciones',
            error: error.message
        });
    }
};

// Buscar una donación por ID
exports.buscarDonacion = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El ID de la donación no es válido'
            });
        }

        const resultado = await Donacion.obtenerDonacionPorId(id);

        if (!resultado) {
            return res.status(404).json({
                mensaje: 'Donación no encontrada'
            });
        }

        res.json(resultado);
    } catch (error) {
        console.error('Error al consultar la donación:', error);

        res.status(500).json({
            mensaje: 'Error al consultar la donación',
            error: error.message
        });
    }
};

// Registrar una donación
exports.crearDonacion = async (req, res) => {
    try {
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

        const id = await Donacion.registrarDonacion(datos);

        res.status(201).json({
            mensaje: 'Donación registrada correctamente',
            id_don: id
        });
    } catch (error) {
        console.error('Error al registrar donación:', error);

        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({
                mensaje: 'Uno de los registros relacionados no existe'
            });
        }

        res.status(500).json({
            mensaje: 'Error al registrar la donación',
            error: error.message
        });
    }
};

// Actualizar una donación
exports.editarDonacion = async (req, res) => {
    try {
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

        const resultado = await Donacion.actualizarDonacion(id, datos);

        if (resultado === 0) {
            return res.status(404).json({
                mensaje: 'Donación no encontrada'
            });
        }

        res.json({
            mensaje: 'Donación actualizada correctamente'
        });
    } catch (error) {
        console.error('Error al actualizar donación:', error);

        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({
                mensaje: 'Uno de los registros relacionados no existe'
            });
        }

        res.status(500).json({
            mensaje: 'Error al actualizar la donación',
            error: error.message
        });
    }
};

// Eliminar una donación
exports.borrarDonacion = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El ID de la donación no es válido'
            });
        }

        const resultado = await Donacion.eliminarDonacion(id);

        if (resultado === 0) {
            return res.status(404).json({
                mensaje: 'Donación no encontrada'
            });
        }

        res.json({
            mensaje: 'Donación eliminada correctamente'
        });
    } catch (error) {
        console.error('Error al eliminar donación:', error);

        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar esta donación porque tiene aportes relacionados'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar la donación',
            error: error.message
        });
    }
};
