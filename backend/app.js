const express = require('express');
const cors = require('cors');
const path = require('path');
const rutas = require('./routes/index.routes');

const app = express();

// Configuración
app.use(cors());
app.use(express.json());

// Mostrar fotografías de las mascotas
const rutaUploads = path.join(__dirname, 'uploads');

console.log('Carpeta de fotografías:', rutaUploads);

app.use('/uploads', express.static(rutaUploads));

// Rutas de la API
app.use('/api', rutas);

// Ruta principal
app.get('/', (req, res) => {
    res.send('¡Bienvenido a la API de Huellitas que Unen!');
});

module.exports = app;