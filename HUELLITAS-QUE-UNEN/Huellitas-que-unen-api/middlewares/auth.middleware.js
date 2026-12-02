
const jwt = require('jsonwebtoken');

// Verificar si el usuario ha iniciado sesión
const verificarToken = (req, res, next) => {

    // Obtener el token del encabezado
    const encabezado = req.headers['authorization'];

    if (!encabezado) {
        return res.status(401).json({
            mensaje: 'No se ha proporcionado un token de acceso'
        });
    }

    // Separar Bearer del token
    const token = encabezado.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            mensaje: 'El formato del token no es válido'
        });
    }

    try {

        // Verificar el token
        const datosUsuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Guardar los datos del usuario en la petición
        req.usuario = datosUsuario;

        next();

    } catch (error) {

        return res.status(401).json({
            mensaje: 'El token es inválido o ha expirado'
        });
    }
};

// Exportar middleware
module.exports = {
    verificarToken
};
