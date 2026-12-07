
const AporteEconomico = require('../models/aporteEconomico.model');

// Listar aportes económicos
const listarAportesEconomicos = (req, res) => {
    AporteEconomico.obtenerAportesEconomicos((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar los aportes económicos'
            });
        }

        res.status(200).json(resultados);
    });
};

// Buscar aporte económico por ID
const buscarAporteEconomico = (req, res) => {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
        return res.status(400).json({
            mensaje: 'El ID debe ser numérico'
        });
    }

    AporteEconomico.obtenerAporteEconomicoPorId(id, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar el aporte económico'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'Aporte económico no encontrado'
            });
        }

        res.status(200).json(resultados[0]);
    });
};

// Registrar aporte económico
const crearAporteEconomico = (req, res) => {
    const { id_don, id_transf, apt_eco_medio } = req.body;

    if (!id_don || !id_transf || !apt_eco_medio) {
        return res.status(400).json({
            mensaje: 'Los campos obligatorios están incompletos'
        });
    }

    if (
        !Number.isInteger(Number(id_don)) ||
        Number(id_don) <= 0 ||
        !Number.isInteger(Number(id_transf)) ||
        Number(id_transf) <= 0
    ) {
        return res.status(400).json({
            mensaje: 'Los identificadores no son válidos'
        });
    }

    if (
        typeof apt_eco_medio !== 'string' ||
        apt_eco_medio.trim() === '' ||
        apt_eco_medio.length > 50
    ) {
        return res.status(400).json({
            mensaje: 'El medio de aporte debe tener entre 1 y 50 caracteres'
        });
    }

    const datos = {
        id_don,
        id_transf,
        apt_eco_medio: apt_eco_medio.trim()
    };

    AporteEconomico.registrarAporteEconomico(datos, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                return res.status(400).json({
                    mensaje: 'La donación o transferencia indicada no existe'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al registrar el aporte económico'
            });
        }

        res.status(201).json({
            mensaje: 'Aporte económico registrado correctamente',
            id_aporte_eco: resultado.insertId
        });
    });
};

// Actualizar aporte económico
const editarAporteEconomico = (req, res) => {
    const { id } = req.params;
    const { id_don, id_transf, apt_eco_medio } = req.body;

    if (!/^\d+$/.test(id)) {
        return res.status(400).json({
            mensaje: 'El ID debe ser numérico'
        });
    }

    if (
        !id_don ||
        !id_transf ||
        !apt_eco_medio
    ) {
        return res.status(400).json({
            mensaje: 'Los campos obligatorios están incompletos'
        });
    }

    if (
        !Number.isInteger(Number(id_don)) ||
        Number(id_don) <= 0 ||
        !Number.isInteger(Number(id_transf)) ||
        Number(id_transf) <= 0
    ) {
        return res.status(400).json({
            mensaje: 'Los identificadores no son válidos'
        });
    }

    if (
        typeof apt_eco_medio !== 'string' ||
        apt_eco_medio.trim() === '' ||
        apt_eco_medio.length > 50
    ) {
        return res.status(400).json({
            mensaje: 'El medio de aporte no es válido'
        });
    }

    const datos = {
        id_don,
        id_transf,
        apt_eco_medio: apt_eco_medio.trim()
    };

    AporteEconomico.actualizarAporteEconomico(id, datos, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                return res.status(400).json({
                    mensaje: 'La donación o transferencia indicada no existe'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al actualizar el aporte económico'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Aporte económico no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Aporte económico actualizado correctamente'
        });
    });
};

// Eliminar aporte económico
const borrarAporteEconomico = (req, res) => {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
        return res.status(400).json({
            mensaje: 'El ID debe ser numérico'
        });
    }

    AporteEconomico.eliminarAporteEconomico(id, (error, resultado) => {
        if (error) {
            if (error.code === 'ER_ROW_IS_REFERENCED_2') {
                return res.status(409).json({
                    mensaje: 'No se puede eliminar porque tiene registros relacionados'
                });
            }

            return res.status(500).json({
                mensaje: 'Error al eliminar el aporte económico'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Aporte económico no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Aporte económico eliminado correctamente'
        });
    });
};

module.exports = {
    listarAportesEconomicos,
    buscarAporteEconomico,
    crearAporteEconomico,
    editarAporteEconomico,
    borrarAporteEconomico
};
