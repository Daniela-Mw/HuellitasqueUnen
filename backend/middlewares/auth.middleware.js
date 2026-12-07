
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
    const partes = encabezado.trim().split(/\s+/);
const token = partes[1];

console.log('Cantidad de partes:', partes.length);
console.log('Longitud del token:', token ? token.length : 0);
console.log('Tiene tres partes:', token ? token.split('.').length === 3 : false);
console.log('Tiene comillas:', token ? token.includes('"') || token.includes("'") : false);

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

    console.error('Error al verificar el token:', error.message);

    return res.status(401).json({
        mensaje: 'El token es inválido o ha expirado'
    });
}
};

// Exportar middleware
module.exports = {
    verificarToken
};
