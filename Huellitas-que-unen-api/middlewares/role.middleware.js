
const verificarRol = (...rolesPermitidos) => {

    return (req, res, next) => {

        // Verificar que exista un usuario autenticado
        if (!req.usuario) {
            return res.status(401).json({
                mensaje: 'Debes iniciar sesión para acceder'
            });
        }

        // Verificar si el rol está permitido
        if (!rolesPermitidos.includes(req.usuario.id_rol)) {
            return res.status(403).json({
                mensaje: 'No tienes permisos para realizar esta acción'
            });
        }

        // Permitir continuar
        next();
    };
};

module.exports = {
    verificarRol
};
