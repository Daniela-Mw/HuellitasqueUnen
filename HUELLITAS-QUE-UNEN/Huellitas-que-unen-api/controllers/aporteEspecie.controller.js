
const AporteEspecie = require('../models/aporteEspecie.model');

// Listar todos los aportes en especie
const listarAportesEspecie = (req, res) => {
    AporteEspecie.obtenerAportesEspecie((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar los aportes en especie',
                error: error.message
            });
        }

        res.json(resultados);
    });
};

// Buscar un aporte en especie por ID
const buscarAporteEspecie = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensaje: 'El ID del aporte no es válido'
        });
    }

    AporteEspecie.obtenerAporteEspeciePorId(id, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al buscar el aporte en especie',
                error: error.message
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró el aporte en especie'
            });
        }

        res.json(resultados[0]);
    });
};

// Registrar un aporte en especie
const crearAporteEspecie = (req, res) => {
    const { id_don, id_prod } = req.body;

    if (
        !Number.isInteger(Number(id_don)) ||
        Number(id_don) <= 0 ||
        !Number.isInteger(Number(id_prod)) ||
        Number(id_prod) <= 0
    ) {
        return res.status(400).json({
            mensaje: 'Debes proporcionar un ID de donación y un ID de producto válidos'
        });
    }

    AporteEspecie.registrarAporteEspecie(
        { id_don, id_prod },
        (error, resultado) => {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        mensaje: 'Este producto ya está registrado en un aporte en especie'
                    });
                }

                if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                    return res.status(400).json({
                        mensaje: 'La donación o el producto indicado no existe'
                    });
                }

                return res.status(500).json({
                    mensaje: 'Error al registrar el aporte en especie',
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: 'Aporte en especie registrado correctamente',
                id_aporte_esp: resultado.insertId
            });
        }
    );
};

// Actualizar un aporte en especie
const editarAporteEspecie = (req, res) => {
    const id = Number(req.params.id);
    const { id_don, id_prod } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensaje: 'El ID del aporte no es válido'
        });
    }

    if (
        !Number.isInteger(Number(id_don)) ||
        Number(id_don) <= 0 ||
        !Number.isInteger(Number(id_prod)) ||
        Number(id_prod) <= 0
    ) {
        return res.status(400).json({
            mensaje: 'Debes proporcionar un ID de donación y un ID de producto válidos'
        });
    }

    AporteEspecie.actualizarAporteEspecie(
        id,
        { id_don, id_prod },
        (error, resultado) => {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        mensaje: 'Este producto ya está registrado en otro aporte en especie'
                    });
                }

                if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                    return res.status(400).json({
                        mensaje: 'La donación o el producto indicado no existe'
                    });
                }

                return res.status(500).json({
                    mensaje: 'Error al actualizar el aporte en especie',
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'No se encontró el aporte en especie'
                });
            }

            res.json({
                mensaje: 'Aporte en especie actualizado correctamente'
            });
        }
    );
};

// Eliminar un aporte en especie
const borrarAporteEspecie = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensaje: 'El ID del aporte no es válido'
        });
    }

    AporteEspecie.eliminarAporteEspecie(id, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al eliminar el aporte en especie',
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'No se encontró el aporte en especie'
            });
        }

        res.json({
            mensaje: 'Aporte en especie eliminado correctamente'
        });
    });
};

module.exports = {
    listarAportesEspecie,
    buscarAporteEspecie,
    crearAporteEspecie,
    editarAporteEspecie,
    borrarAporteEspecie
};
