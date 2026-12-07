
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { randomUUID } = require('crypto');

// Carpeta donde se guardarán las fotografías
const carpetaUploads = path.join(__dirname, '..', 'uploads');
const carpetaMascotas = path.join(carpetaUploads, 'mascotas');

// Crear las carpetas automáticamente si no existen
if (!fs.existsSync(carpetaMascotas)) {
    fs.mkdirSync(carpetaMascotas, { recursive: true });
}

// Configuración del almacenamiento
const almacenamiento = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, carpetaMascotas);
    },

    filename: (req, file, callback) => {
        const extension = path.extname(file.originalname).toLowerCase();
        const nombreArchivo = `${randomUUID()}${extension}`;

        callback(null, nombreArchivo);
    }
});

// Permitir únicamente archivos de imagen
const filtroImagenes = (req, file, callback) => {
    const extensionesPermitidas = [
        '.jpg',
        '.jpeg',
        '.png',
        '.webp'
    ];

    const extension = path.extname(file.originalname).toLowerCase();

    if (
        !file.mimetype.startsWith('image/') ||
        !extensionesPermitidas.includes(extension)
    ) {
        return callback(
            new Error('Solo se permiten imágenes JPG, JPEG, PNG o WEBP.')
        );
    }

    callback(null, true);
};

// Configuración de Multer
const upload = multer({
    storage: almacenamiento,
    fileFilter: filtroImagenes,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = upload;
