
const Mascota = require('../models/mascota.model');

// Validar identificadores
const validarId = (id) => {
    return Number.isInteger(Number(id)) && Number(id) > 0;
};

// Validar identificadores opcionales
const validarIdOpcional = (id) => {
    return id === null || id === '' ||
        (Number.isInteger(Number(id)) && Number(id) > 0);
};

// Validar fecha
const validarFecha = (fecha) => {
    if (fecha === null || fecha === '') return true;

    if (typeof fecha !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        return false;
    }

    const [anio, mes, dia] = fecha.split('-').map(Number);
    const fechaReal = new Date(anio, mes - 1, dia);

    return fechaReal.getFullYear() === anio &&
        fechaReal.getMonth() === mes - 1 &&
        fechaReal.getDate() === dia;
};

// Preparar y validar los datos
const prepararDatos = (datos) => {
    const obligatorios = [
        'masc_nombre',
        'masc_genero',
        'masc_tamano',
        'masc_esterilizado',
        'id_raza',
        'id_resc'
    ];

    for (const campo of obligatorios) {
        if (datos[campo] === undefined ||
            datos[campo] === null ||
            String(datos[campo]).trim() === '') {
            return `El campo ${campo} es obligatorio`;
        }
    }

    const opciones = {
        masc_genero: ['Macho', 'Hembra'],
        masc_estado_salud: ['Sano', 'Enfermo', 'En tratamiento', 'Recuperacion'],
        masc_tamano: ['Pequeño', 'Mediano', 'Grande'],
        masc_esterilizado: ['Esterilizado', 'Sin esterilizar'],
        masc_estado_adop: ['Disponible', 'En proceso', 'Adoptado', 'No disponible'],
        masc_unidad_edad: ['Día', 'Mes', 'Año']
    };

    for (const campo in opciones) {
        if (datos[campo] !== undefined &&
            datos[campo] !== null &&
            datos[campo] !== '' &&
            !opciones[campo].includes(datos[campo])) {
            return `El valor del campo ${campo} no es válido`;
        }
    }

    if (!validarId(datos.id_raza) || !validarId(datos.id_resc)) {
        return 'El ID de raza y el ID de rescatista deben ser válidos';
    }

    if (!validarIdOpcional(datos.id_adopt)) {
        return 'El ID del adoptante no es válido';
    }

    if (datos.masc_valor_edad !== undefined &&
        datos.masc_valor_edad !== null &&
        datos.masc_valor_edad !== '' &&
        (!Number.isInteger(Number(datos.masc_valor_edad)) ||
        Number(datos.masc_valor_edad) < 0)) {
        return 'La edad debe ser un número entero igual o mayor que cero';
    }

    if (!validarFecha(datos.masc_fecha_adopcion)) {
        return 'La fecha de adopción debe tener el formato YYYY-MM-DD y ser válida';
    }

    if (datos.masc_nombre.length > 100) {
        return 'El nombre no puede superar los 100 caracteres';
    }

    return null;
};

// Organizar los datos para la base de datos
const organizarDatos = (datos) => ({
    masc_nombre: datos.masc_nombre.trim(),
    masc_genero: datos.masc_genero,
    masc_valor_edad: datos.masc_valor_edad ?? null,
    masc_unidad_edad: datos.masc_unidad_edad || null,
    masc_estado_salud: datos.masc_estado_salud || 'Sano',
    masc_tamano: datos.masc_tamano,
    masc_esterilizado: datos.masc_esterilizado || 'Sin esterilizar',
    masc_estado_adop: datos.masc_estado_adop || 'Disponible',
    masc_fecha_adopcion: datos.masc_fecha_adopcion || null,
    masc_descripcion: datos.masc_descripcion || null,
    id_raza: datos.id_raza,
    masc_raza_otra: datos.masc_raza_otra || null,
    id_resc: datos.id_resc,
    id_adopt: datos.id_adopt || null,
    masc_fotografia: datos.masc_fotografia || null
});

// Listar mascotas
exports.listarMascotas = async (req, res) => {
    try {
        const resultados = await Mascota.obtenerMascotas();
        res.json(resultados);
    } catch (error) {
        console.error('Error al consultar las mascotas:', error);

        res.status(500).json({
            mensaje: 'Error al consultar las mascotas',
            error: error.message
        });
    }
};

// Buscar mascota por ID
exports.buscarMascota = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El ID de la mascota no es válido'
            });
        }

        const resultado = await Mascota.obtenerMascotaPorId(id);

        if (!resultado) {
            return res.status(404).json({
                mensaje: 'Mascota no encontrada'
            });
        }

        res.json(resultado);
    } catch (error) {
        console.error('Error al consultar la mascota:', error);

        res.status(500).json({
            mensaje: 'Error al consultar la mascota',
            error: error.message
        });
    }
};

// Registrar mascota
exports.crearMascota = async (req, res) => {
    try {
        const errorValidacion = prepararDatos(req.body);

        if (errorValidacion) {
            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        const datos = organizarDatos(req.body);

        const resultado = await Mascota.registrarMascota(datos);

        res.status(201).json({
            mensaje: 'Mascota registrada correctamente',
            id_masc: resultado.insertId
        });
    } catch (error) {
        console.error('Error al registrar la mascota:', error);

        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({
                mensaje: 'La raza o el rescatista indicado no existe'
            });
        }

        res.status(500).json({
            mensaje: 'Error al registrar la mascota',
            error: error.message
        });
    }
};

// Actualizar mascota
exports.editarMascota = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El ID de la mascota no es válido'
            });
        }

        const errorValidacion = prepararDatos(req.body);

        if (errorValidacion) {
            return res.status(400).json({
                mensaje: errorValidacion
            });
        }

        const datos = organizarDatos(req.body);

        const resultado = await Mascota.actualizarMascota(id, datos);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Mascota no encontrada'
            });
        }

        res.json({
            mensaje: 'Mascota actualizada correctamente'
        });
    } catch (error) {
        console.error('Error al actualizar la mascota:', error);

        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({
                mensaje: 'La raza, el rescatista o el adoptante indicado no existe'
            });
        }

        res.status(500).json({
            mensaje: 'Error al actualizar la mascota',
            error: error.message
        });
    }
};

// Eliminar mascota
exports.borrarMascota = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El ID de la mascota no es válido'
            });
        }

        const resultado = await Mascota.eliminarMascota(id);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Mascota no encontrada'
            });
        }

        res.json({
            mensaje: 'Mascota eliminada correctamente'
        });
    } catch (error) {
        console.error('Error al eliminar la mascota:', error);

        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensaje: 'No se puede eliminar esta mascota porque tiene registros relacionados'
            });
        }

        res.status(500).json({
            mensaje: 'Error al eliminar la mascota',
            error: error.message
        });
    }
};
