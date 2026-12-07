
const DashboardModel = require('../models/dashboard.model');

// Obtener estadísticas del panel administrativo
const obtenerEstadisticas = async (req, res) => {
    try {
        const estadisticas = await DashboardModel.obtenerEstadisticas();

        res.status(200).json({
            mensaje: 'Estadísticas obtenidas correctamente',
            datos: estadisticas
        });

    } catch (error) {
        console.error('Error al obtener estadísticas:', error);

        res.status(500).json({
            mensaje: 'Error al consultar las estadísticas del panel administrativo'
        });
    }
};

// Obtener estadísticas de mascotas
const obtenerEstadisticasMascotas = async (req, res) => {
    try {
        const datos = await DashboardModel.obtenerEstadisticasMascotas();

        res.status(200).json({
            mensaje: 'Estadísticas de mascotas obtenidas correctamente',
            datos
        });

    } catch (error) {
        console.error('Error en estadísticas de mascotas:', error);

        res.status(500).json({
            mensaje: 'Error al consultar las estadísticas de mascotas'
        });
    }
};

// Obtener estadísticas de solicitudes
const obtenerEstadisticasSolicitudes = async (req, res) => {
    try {
        const datos = await DashboardModel.obtenerEstadisticasSolicitudes();

        res.status(200).json({
            mensaje: 'Estadísticas de solicitudes obtenidas correctamente',
            datos
        });

    } catch (error) {
        console.error('Error en estadísticas de solicitudes:', error);

        res.status(500).json({
            mensaje: 'Error al consultar las estadísticas de solicitudes'
        });
    }
};

// Obtener estadísticas de usuarios
const obtenerEstadisticasUsuarios = async (req, res) => {
    try {
        const datos = await DashboardModel.obtenerEstadisticasUsuarios();

        res.status(200).json({
            mensaje: 'Estadísticas de usuarios obtenidas correctamente',
            datos
        });

    } catch (error) {
        console.error('Error en estadísticas de usuarios:', error);

        res.status(500).json({
            mensaje: 'Error al consultar las estadísticas de usuarios'
        });
    }
};

// Obtener estadísticas del rescatista autenticado
const obtenerEstadisticasRescatista = async (req, res) => {
    try {
        const idUsuario = req.usuario.id_usr;

        const datos =
            await DashboardModel.obtenerEstadisticasRescatista(idUsuario);

        if (!datos) {
            return res.status(404).json({
                mensaje: 'No se encontró el perfil de rescatista asociado a tu usuario'
            });
        }

        return res.status(200).json({
            mensaje: 'Estadísticas del rescatista obtenidas correctamente',
            datos
        });

    } catch (error) {
        console.error('Error en estadísticas del rescatista:', error);

        return res.status(500).json({
            mensaje: 'Error al consultar las estadísticas del rescatista'
        });
    }
};

module.exports = {
    obtenerEstadisticas,
    obtenerEstadisticasMascotas,
    obtenerEstadisticasSolicitudes,
    obtenerEstadisticasUsuarios,
    obtenerEstadisticasRescatista
};
